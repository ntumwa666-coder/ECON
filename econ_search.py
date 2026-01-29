#!/usr/bin/env python3
"""Economics news search tool for Uganda-focused security topics."""

import argparse
import concurrent.futures
import dataclasses
import datetime as dt
import logging
import re
from typing import List, Optional

import feedparser
import requests
from bs4 import BeautifulSoup
from rich.console import Console
from rich.table import Table


console = Console()


TOPIC_KEYWORDS = [
    "uganda",
    "east africa",
    "eac",
    "oil",
    "gas",
    "energy",
    "electricity",
    "refinery",
    "pipeline",
    "tilenga",
    "kingfisher",
    "industry",
    "manufacturing",
    "finance",
    "bank",
    "imf",
    "world bank",
    "monetary",
    "inflation",
    "currency",
    "shilling",
    "money laundering",
    "aml",
    "compliance",
    "economic policy",
    "policy",
    "mining",
    "cobalt",
    "gold",
    "rare earth",
    "security",
]


@dataclasses.dataclass
class NewsEntry:
    title: str
    link: str
    summary: str
    published: Optional[dt.datetime]
    source: str


RSS_SOURCES = {
    "AllAfrica": "https://allafrica.com/tools/headlines/rdf/business/headlines.rdf",
    "The East African": "https://www.theeastafrican.co.ke/latestrss.rss",
    "Reuters Africa": "https://www.reutersagency.com/feed/?best-topics=business-finance&post_type=best",
    "Oil and Gas Journal": "https://www.ogj.com/rss-feeds/all-content.rss",
    "Mining Weekly": "https://www.miningweekly.com/page/rss",
    "Africa Intelligence": "https://www.africaintelligence.com/rss/all/feed.xml",
}


HTML_SOURCES = {
    "UN News Africa": "https://news.un.org/en/tags/africa",
    "IMF News": "https://www.imf.org/en/News",
}


def parse_date(entry):
    for key in ("published_parsed", "updated_parsed"):
        struct = entry.get(key)
        if struct:
            return dt.datetime(*struct[:6])
    return None


def filter_entry(text: str) -> bool:
    text_lower = text.lower()
    return any(keyword in text_lower for keyword in TOPIC_KEYWORDS)


def fetch_rss(name: str, url: str) -> List[NewsEntry]:
    try:
        feed = feedparser.parse(url)
    except Exception as exc:
        logging.warning("Failed to load %s: %s", name, exc)
        return []

    entries: List[NewsEntry] = []
    for entry in feed.entries:
        content_parts = [entry.get("title", ""), entry.get("summary", "")]
        text = " ".join(content_parts)
        if not filter_entry(text):
            continue
        entries.append(
            NewsEntry(
                title=entry.get("title", "(no title)"),
                link=entry.get("link", ""),
                summary=BeautifulSoup(entry.get("summary", ""), "html.parser").get_text(" "),
                published=parse_date(entry),
                source=name,
            )
        )
    return entries


def fetch_html(name: str, url: str) -> List[NewsEntry]:
    try:
        resp = requests.get(url, timeout=10)
        resp.raise_for_status()
    except Exception as exc:
        logging.warning("Failed to load %s: %s", name, exc)
        return []

    soup = BeautifulSoup(resp.text, "html.parser")
    entries: List[NewsEntry] = []

    for article in soup.select("article"):
        title_tag = article.find(["h2", "h3"])
        if not title_tag:
            continue
        title = title_tag.get_text(strip=True)
        link_tag = title_tag.find("a")
        link = link_tag["href"] if link_tag and link_tag.has_attr("href") else url
        summary_tag = article.find("p")
        summary = summary_tag.get_text(strip=True) if summary_tag else ""
        text = f"{title} {summary}"
        if not filter_entry(text):
            continue
        entries.append(
            NewsEntry(
                title=title,
                link=link,
                summary=summary,
                published=None,
                source=name,
            )
        )
    return entries


def search_news(limit: int = 30) -> List[NewsEntry]:
    entries: List[NewsEntry] = []
    with concurrent.futures.ThreadPoolExecutor(max_workers=6) as executor:
        futures = []
        for name, url in RSS_SOURCES.items():
            futures.append(executor.submit(fetch_rss, name, url))
        for name, url in HTML_SOURCES.items():
            futures.append(executor.submit(fetch_html, name, url))

        for future in concurrent.futures.as_completed(futures):
            entries.extend(future.result())

    entries.sort(key=lambda e: e.published or dt.datetime.min, reverse=True)
    return entries[:limit]


def format_entry(entry: NewsEntry) -> List[str]:
    date_str = entry.published.strftime("%Y-%m-%d %H:%M") if entry.published else "N/A"
    return [entry.source, date_str, entry.title, entry.summary[:120] + ("..." if len(entry.summary) > 120 else ""), entry.link]


def run_cli(limit: int, query: Optional[str]) -> None:
    entries = search_news(limit)
    if query:
        pattern = re.compile(query, re.IGNORECASE)
        entries = [entry for entry in entries if pattern.search(entry.title) or pattern.search(entry.summary)]

    if not entries:
        console.print("No relevant articles found.")
        return

    table = Table(show_header=True, header_style="bold magenta")
    table.add_column("Source", style="cyan", no_wrap=True)
    table.add_column("Date", style="green")
    table.add_column("Title", style="white", max_width=40)
    table.add_column("Summary", style="white", max_width=60)
    table.add_column("Link", style="blue", overflow="fold")

    for entry in entries:
        table.add_row(*format_entry(entry))

    console.print(table)


def main():
    parser = argparse.ArgumentParser(description="Search economics news relevant to Uganda's economic security.")
    parser.add_argument("--limit", type=int, default=30, help="Number of articles to display")
    parser.add_argument("--query", type=str, help="Optional keyword to filter results")
    args = parser.parse_args()

    run_cli(limit=args.limit, query=args.query)


if __name__ == "__main__":
    main()
