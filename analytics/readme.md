# Analytics

This directory contains tools for generating analytics reports from Google Analytics 4 data.

## Installing the environment

Dependencies are managed with [uv](https://docs.astral.sh/uv/), declared in `pyproject.toml` and pinned in `uv.lock`.

- Install uv, e.g. with `brew install uv` or `curl -LsSf https://astral.sh/uv/install.sh | sh`.
- From this folder, run `uv sync`. This creates `./.venv`, provisions the Python version given in `.python-version`, and installs the `analytics` package from [data-browser](https://github.com/DataBiosphere/data-browser) along with its dependencies.

There's no need to activate the environment: prefixing a command with `uv run` runs it in the environment, re-syncing first if the lock file has changed. If you'd rather activate it anyway, run `source ./.venv/bin/activate`, and `deactivate` to exit.

To change dependencies (e.g. to move to a newer `analytics` release tag), edit `pyproject.toml` and run `uv lock` to update `uv.lock`.

## Generating Static Analytics Site

The `generate_static_site.py` script creates a static HTML site with interactive charts, suitable for hosting on GitHub Pages. It calls `generate_site()` from the `analytics` package's [static site generator](https://github.com/DataBiosphere/data-browser/tree/main/analytics/analytics_package/analytics/static_site), which the data-browser apps' reports also use. The script holds only NCPI's configuration: branding, the GA4 property and the custom events to count.

The package writes everything in `site/`: `index.html` from its template, `analytics.css` and `analytics.js` (copies of findable-ui's `static/` files), and the JSON files in `site/data/`. Don't edit those files by hand; change the package or the script's configuration, and regenerate. To pick up a newer template or findable-ui version, move the `analytics` tag in `pyproject.toml` to a newer release and run `uv lock`.

### Generate fresh data

1. Save the GA4 OAuth client secret as `.credentials/ga4_credentials.json` at the repository root, or set `NCPI_ANALYTICS_REPORTING_CLIENT_SECRET_PATH` to its path
2. Update `constants.py` with the current month
3. Run the script:
   ```bash
   uv run python generate_static_site.py
   ```
4. You'll be prompted to authenticate with Google (browser window opens)
5. The page, its stylesheet and script, and the JSON files in `site/data/` are written to `site/`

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
