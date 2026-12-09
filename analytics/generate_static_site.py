#!/usr/bin/env python3
"""Generate the static analytics site for the NCPI Dataset Catalog.

Usage:
    cd analytics
    uv run python generate_static_site.py
"""

import os
from pathlib import Path

import analytics.api as ga
from analytics.static_site import generate_site

from constants import (
    ANALYTICS_START,
    CURRENT_MONTH,
    HISTORIC_UA_DATA_PATH,
    NCPI_CATALOG_ID,
    OAUTH_PORT,
    SECRET_NAME,
)

ANALYTICS_DIR = Path(__file__).resolve().parent


def main():
    """Authenticate with GA4, then write the site to `site/`."""
    os.environ.setdefault(
        SECRET_NAME, str(ANALYTICS_DIR.parent / ".credentials" / "ga4_credentials.json")
    )

    ga_authentication = ga.authenticate(
        SECRET_NAME,
        ga.ga4_service_params,
        port=OAUTH_PORT,
    )

    generate_site(
        ga_authentication=ga_authentication,
        config={
            "site_title": "NCPI Data Catalog User Analytics",
            "logo_url": "https://ncpi-data.org/images/logoNCPI.png",
            "logo_width": 70.34,
            "logo_height": 36,
            "favicon_url": "https://ncpi-data.org/favicons/favicon.ico",
            "logo_link": "https://ncpi-data.org/platforms",
            "primary_color": "#035C94",
            "primary_color_dark": "#003E76",
            "event_counts": [
                {"label": "Chat Submissions", "event_key": "chat_submitted"},
            ],
        },
        property_id=NCPI_CATALOG_ID,
        current_month=CURRENT_MONTH,
        analytics_start=ANALYTICS_START,
        output_dir=ANALYTICS_DIR / "site",
        custom_events=[
            {"event_name": "chat_submitted", "label": "Chat Submissions"},
        ],
        historic_data_path=ANALYTICS_DIR / HISTORIC_UA_DATA_PATH,
        file_downloads=False,
        file_download_events=False,
    )


if __name__ == "__main__":
    main()
