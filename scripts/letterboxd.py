"""Save the latest films from a public Letterboxd diary to data/letterboxd.json.

Run by .github/workflows/letterboxd.yml once a day. Uses only the Python
standard library. If Letterboxd can't be reached, the old file is kept.
"""
import json
import os
import sys
import urllib.request
import xml.etree.ElementTree as ET
from datetime import datetime, timezone

USER = os.environ.get("LETTERBOXD_USER", "").strip().strip("/")
COUNT = int(os.environ.get("LETTERBOXD_COUNT", "4"))
OUT = os.environ.get("LETTERBOXD_OUT", "data/letterboxd.json")
NS = {"lb": "https://letterboxd.com"}


def stars(rating):
    if not rating:
        return ""
    r = float(rating)
    return "★" * int(r) + ("½" if r % 1 else "")


def main():
    if not USER:
        print("LETTERBOXD_USER is not set; nothing to do.")
        return 0
    url = f"https://letterboxd.com/{USER}/rss/"
    req = urllib.request.Request(url, headers={"User-Agent": "portfolio-letterboxd-feed/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            root = ET.fromstring(r.read())
    except Exception as e:  # keep the last good file
        print(f"Could not read {url}: {e}")
        return 0

    films = []
    for item in root.iter("item"):
        title = item.findtext("lb:filmTitle", namespaces=NS)
        if not title:  # lists and other non-diary entries
            continue
        films.append({
            "title": title,
            "year": item.findtext("lb:filmYear", default="", namespaces=NS),
            "stars": stars(item.findtext("lb:memberRating", namespaces=NS)),
            "watched": item.findtext("lb:watchedDate", default="", namespaces=NS),
            "link": item.findtext("link", default=""),
        })
    # newest watch first (the feed is ordered by when entries were logged)
    films.sort(key=lambda f: f["watched"], reverse=True)
    films = films[:COUNT]

    data = {
        "profile": f"https://letterboxd.com/{USER}/",
        "films": films,
    }
    old = None
    if os.path.exists(OUT):
        with open(OUT, encoding="utf-8") as f:
            old = json.load(f)
    if old and old.get("films") == films and old.get("profile") == data["profile"]:
        print("No new films.")
        return 0
    data["updated"] = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(data, f, ensure_ascii=False, indent=2)
        f.write("\n")
    print(f"Saved {len(films)} films to {OUT}.")
    return 0


if __name__ == "__main__":
    sys.exit(main())
