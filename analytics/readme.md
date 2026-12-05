# Analytics

This directory contains tools for generating analytics reports from Google Analytics 4 data.

## Installing the environment

- Use Python 3.12.4
- Run `python -m venv ./venv` to create a new environment under `./venv`
- Run `source ./venv/bin/activate` to activate the environment
- Run `pip install -r ./requirements.txt` to install requirements

## Deactivating/reactivating

- To deactivate the environment, run `deactivate`
- To activate the environment again, run `source ./venv/bin/activate`

## Generating Static Analytics Site

The `generate_static_site.py` script creates a static HTML site with interactive charts, suitable for hosting on GitHub Pages.

### Generate fresh data

1. Save the GA4 OAuth client secret as `.credentials/ga4_credentials.json` at the repository root, or set `NCPI_ANALYTICS_REPORTING_CLIENT_SECRET_PATH` to its path
2. Update `constants.py` with the current month
3. Activate the venv and run the script:
   ```bash
   source ./venv/bin/activate
   python generate_static_site.py
   ```
4. You'll be prompted to authenticate with Google (browser window opens)
5. JSON files will be written to `site/data/`

### Run locally

```bash
cd site
python -m http.server 8080
```

Then open http://localhost:8080 in your browser.

### Deploy to GitHub Pages

The `site/` directory can be deployed directly to GitHub Pages:

1. Push the `site/` directory to a `gh-pages` branch, or
2. Configure GitHub Pages to serve from `analytics/site/` on main branch
