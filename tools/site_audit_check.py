#!/usr/bin/env python3
"""Static validation checks for The Caldera Throne website.

This script intentionally uses only the Python standard library so it can run
on a plain static-site checkout.
"""

from __future__ import annotations

import json
import re
import sys
import xml.etree.ElementTree as ET
from pathlib import Path
from urllib.parse import unquote, urlparse


ROOT = Path(__file__).resolve().parents[1]
DOMAIN = "https://thecalderathrone.com"

PUBLIC_PAGES = {
    "index.html": f"{DOMAIN}/",
    "novels.html": f"{DOMAIN}/novels",
    "characters.html": f"{DOMAIN}/characters",
    "illustrations.html": f"{DOMAIN}/illustrations",
    "adaptation.html": f"{DOMAIN}/adaptation",
    "author.html": f"{DOMAIN}/author",
    "rights.html": f"{DOMAIN}/rights",
}

EXPECTED_SITEMAP_URLS = set(PUBLIC_PAGES.values())
HTML_URL_RE = re.compile(r"https://thecalderathrone\.com/(?:index|novels|characters|illustrations|adaptation|author|rights)\.html")


def read_text(path: Path) -> str:
    return path.read_text(encoding="utf-8")


def first_match(pattern: str, text: str, flags: int = re.IGNORECASE | re.DOTALL) -> str | None:
    match = re.search(pattern, text, flags)
    return match.group(1).strip() if match else None


def html_attr(tag: str, attr: str) -> str | None:
    return first_match(rf"\b{re.escape(attr)}=['\"]([^'\"]+)['\"]", tag, re.IGNORECASE)


def collect_json_ld(text: str) -> list[str]:
    return re.findall(
        r"<script[^>]+type=['\"]application/ld\+json['\"][^>]*>(.*?)</script>",
        text,
        re.IGNORECASE | re.DOTALL,
    )


def normalize_local_reference(value: str) -> Path | None:
    value = value.strip()

    if not value or value.startswith(("data:", "mailto:", "tel:", "#")):
        return None

    parsed = urlparse(value)

    if parsed.scheme and parsed.netloc and parsed.netloc != "thecalderathrone.com":
        return None

    local_path = parsed.path if parsed.scheme or value.startswith("/") else value
    local_path = unquote(local_path.split("#", 1)[0].split("?", 1)[0])

    if not local_path or local_path == "/":
        return None

    return ROOT / local_path.lstrip("/")


def collect_image_references(text: str) -> list[str]:
    refs = []
    refs.extend(re.findall(r"<img[^>]+src=['\"]([^'\"]+)['\"]", text, re.IGNORECASE))
    refs.extend(re.findall(r"<meta[^>]+(?:property|name)=['\"](?:og:image|twitter:image)['\"][^>]+content=['\"]([^'\"]+)['\"]", text, re.IGNORECASE))
    refs.extend(re.findall(r"<meta[^>]+content=['\"]([^'\"]+)['\"][^>]+(?:property|name)=['\"](?:og:image|twitter:image)['\"]", text, re.IGNORECASE))
    refs.extend(re.findall(r'"image"\s*:\s*"([^"]+)"', text))
    return refs


def check_public_pages(errors: list[str], warnings: list[str]) -> None:
    seen_titles: dict[str, str] = {}
    seen_descriptions: dict[str, str] = {}

    for filename, canonical_url in PUBLIC_PAGES.items():
        path = ROOT / filename
        text = read_text(path)

        html_tag = first_match(r"(<html[^>]+>)", text)
        if not html_tag or html_attr(html_tag, "lang") != "en" or html_attr(html_tag, "dir") != "ltr":
            errors.append(f"{filename}: expected <html lang=\"en\" dir=\"ltr\">.")

        title = first_match(r"<title>(.*?)</title>", text)
        if not title:
            errors.append(f"{filename}: missing title tag.")
        elif title in seen_titles:
            errors.append(f"{filename}: duplicate title also used by {seen_titles[title]}.")
        else:
            seen_titles[title] = filename

        description = first_match(r"<meta[^>]+name=['\"]description['\"][^>]+content=['\"]([^'\"]+)['\"]", text)
        if not description:
            errors.append(f"{filename}: missing meta description.")
        elif description in seen_descriptions:
            errors.append(f"{filename}: duplicate meta description also used by {seen_descriptions[description]}.")
        else:
            seen_descriptions[description] = filename

        canonical = first_match(r"<link[^>]+rel=['\"]canonical['\"][^>]+href=['\"]([^'\"]+)['\"]", text)
        if canonical != canonical_url:
            errors.append(f"{filename}: canonical is {canonical!r}, expected {canonical_url!r}.")

        og_url = first_match(r"<meta[^>]+property=['\"]og:url['\"][^>]+content=['\"]([^'\"]+)['\"]", text)
        if og_url != canonical_url:
            errors.append(f"{filename}: og:url is {og_url!r}, expected {canonical_url!r}.")

        if not re.search(r"<meta[^>]+name=['\"]twitter:card['\"]", text, re.IGNORECASE):
            errors.append(f"{filename}: missing twitter:card metadata.")

        h1_count = len(re.findall(r"<h1\b", text, re.IGNORECASE))
        if h1_count != 1:
            errors.append(f"{filename}: expected one H1, found {h1_count}.")

        if 'class="skip-link" href="#main-content"' not in text:
            errors.append(f"{filename}: missing skip link to main content.")

        if not re.search(r"<main\b[^>]*\bid=['\"]main-content['\"][^>]*\btabindex=['\"]-1['\"]", text, re.IGNORECASE):
            errors.append(f"{filename}: main landmark is missing id=\"main-content\" tabindex=\"-1\".")

        nav_match = re.search(r"<nav\b[^>]*class=['\"]site-nav[^'\"]*['\"][^>]*>(.*?)</nav>", text, re.IGNORECASE | re.DOTALL)
        if not nav_match:
            errors.append(f"{filename}: missing site navigation.")
        else:
            nav_tag = text[nav_match.start(): text.find(">", nav_match.start()) + 1]
            if html_attr(nav_tag, "aria-label") != "Primary navigation":
                errors.append(f"{filename}: primary nav is missing aria-label.")
            for href in re.findall(r"href=['\"]([^'\"]+)['\"]", nav_match.group(1)):
                if href.endswith(".html") or ".html#" in href or ".html?" in href:
                    errors.append(f"{filename}: primary nav contains .html link {href!r}.")

        if HTML_URL_RE.search(text):
            errors.append(f"{filename}: contains an absolute .html public URL.")

        json_ld_blocks = collect_json_ld(text)
        if not json_ld_blocks:
            errors.append(f"{filename}: missing JSON-LD block.")
        for index, block in enumerate(json_ld_blocks, 1):
            try:
                json.loads(block)
            except json.JSONDecodeError as exc:
                errors.append(f"{filename}: JSON-LD block {index} does not parse: {exc}.")

        for ref in collect_image_references(text):
            local_path = normalize_local_reference(ref)
            if local_path and not local_path.exists():
                errors.append(f"{filename}: missing referenced image {ref!r}.")

    if "aria-current=\"page\"" not in read_text(ROOT / "characters.html"):
        warnings.append("characters.html: current-page nav state was not found.")

    if "aria-current=\"page\"" not in read_text(ROOT / "adaptation.html"):
        warnings.append("adaptation.html: current-page nav state was not found.")


def check_sitemap_and_robots(errors: list[str]) -> None:
    sitemap_path = ROOT / "sitemap.xml"
    robots_path = ROOT / "robots.txt"

    tree = ET.parse(sitemap_path)
    namespace = {"sm": "http://www.sitemaps.org/schemas/sitemap/0.9"}
    urls = {element.text.strip() for element in tree.findall(".//sm:loc", namespace) if element.text}

    if urls != EXPECTED_SITEMAP_URLS:
        errors.append(f"sitemap.xml: URLs differ from expected public canonical set: {sorted(urls)}.")

    if any(url.endswith(".html") or url.endswith("/") and url != f"{DOMAIN}/" for url in urls):
        errors.append("sitemap.xml: contains .html or trailing-slash page URL outside the root.")

    robots = read_text(robots_path)
    if f"Sitemap: {DOMAIN}/sitemap.xml" not in robots:
        errors.append("robots.txt: missing expected sitemap URL.")


def check_legacy_pages(errors: list[str]) -> None:
    redirect_text = read_text(ROOT / "book-illustrations.html")
    if "noindex, follow" not in redirect_text:
        errors.append("book-illustrations.html: legacy redirect page should remain noindex, follow.")

    world_text = read_text(ROOT / "world.html")
    if "noindex, follow" not in world_text:
        errors.append("world.html: legacy gallery page should remain noindex, follow.")


def main() -> int:
    errors: list[str] = []
    warnings: list[str] = []

    check_public_pages(errors, warnings)
    check_sitemap_and_robots(errors)
    check_legacy_pages(errors)

    if warnings:
        print("Warnings:")
        for warning in warnings:
            print(f"- {warning}")

    if errors:
        print("Validation failed:")
        for error in errors:
            print(f"- {error}")
        return 1

    print("Static site audit checks passed.")
    print(f"Checked {len(PUBLIC_PAGES)} public pages, sitemap.xml, robots.txt, and legacy noindex pages.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
