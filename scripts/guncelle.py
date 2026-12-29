import datetime
import json
import re
import urllib.request
import xml.etree.ElementTree as ET
from pathlib import Path

DATA_DIR = Path("data")
DATA_DIR.mkdir(exist_ok=True)

# Türkiye saati (UTC+3)
TR_TZ = datetime.timezone(datetime.timedelta(hours=3))
NOW = datetime.datetime.now(TR_TZ)
USER_AGENT = "VatandasPortaliBot/1.0 (https://www.mustafakalayci.xyz)"

# Kullanmak istediğiniz yayıncıların (ör. TRT Haber, Anadolu Ajansı, BBC Türkçe)
# resmi RSS sayfalarından aldığınız güncel RSS bağlantılarını buraya yazın.
RSS_FEEDS = [
    ("Gündem", "BURAYA_RESMI_RSS_ADRESINI_YAZIN"),
]


def fetch_bytes(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=20) as resp:
        return resp.read()


def clean_text(raw: str) -> str:
    text = re.sub(r"<[^>]+>", "", raw or "")
    return " ".join(text.split())


def update_tarihte_bugun() -> None:
    url = (
        "https://tr.wikipedia.org/api/rest_v1/feed/onthisday/events/"
        f"{NOW.month:02d}/{NOW.day:02d}"
    )
    try:
        payload = json.loads(fetch_bytes(url).decode("utf-8"))
        events = payload.get("events", [])
        events_sorted = sorted(events, key=lambda e: e.get("year", 0), reverse=True)

        items = []
        for ev in events_sorted[:8]:
            link = ""
            pages = ev.get("pages") or []
            if pages:
                link = (
                    pages[0]
                    .get("content_urls", {})
                    .get("desktop", {})
                    .get("page", "")
                )
            items.append(
                {
                    "year": ev.get("year"),
                    "text": clean_text(ev.get("text", "")),
                    "link": link,
                }
            )

        if items:
            out = {
                "date": NOW.strftime("%d.%m.%Y"),
                "updated_at": NOW.strftime("%d.%m.%Y %H:%M"),
                "items": items,
            }
            (DATA_DIR / "tarihte-bugun.json").write_text(
                json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
            )
    except Exception as exc:
        print(f"Tarihte Bugün güncellenemedi: {exc}")


def update_haberler() -> None:
    items = []
    for source_name, feed_url in RSS_FEEDS:
        if not feed_url.startswith(("http://", "https://")):
            continue
        try:
            xml_data = fetch_bytes(feed_url)
            root = ET.fromstring(xml_data)
            for item in root.findall(".//item")[:10]:
                title = clean_text(item.findtext("title", ""))
                link = (item.findtext("link", "") or "").strip()
                pub_date = clean_text(item.findtext("pubDate", ""))
                if title and link.startswith(("http://", "https://")):
                    items.append(
                        {
                            "source": source_name,
                            "title": title,
                            "link": link,
                            "pubDate": pub_date,
                        }
                    )
        except Exception as exc:
            print(f"RSS hatası ({source_name}): {exc}")

    # Hata durumunda eski veriyi silmemek için sadece doluysa üzerine yaz
    if items:
        out = {
            "updated_at": NOW.strftime("%d.%m.%Y %H:%M"),
            "items": items[:15],
        }
        (DATA_DIR / "haberler.json").write_text(
            json.dumps(out, ensure_ascii=False, indent=2), encoding="utf-8"
        )


if __name__ == "__main__":
    update_tarihte_bugun()
    update_haberler()
