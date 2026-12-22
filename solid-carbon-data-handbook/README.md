# Solid Carbon Data Handbook

## Overview

A [Quarto website](https://quarto.org/docs/websites/) for discovering, understanding and accessing ODP/IODP core data and other research data for 24 ocean drilling holes of interest to the Solid Carbon project. Created to be a one-stop-shop for researchers to discover and connect a variety of data sources.

## View online

[Open the handbook](https://tjauvic.github.io/SC-map/solid-carbon-data-handbook/)

## Features

- Explore the priority holes with the map and 3D viewer.
- Browse data-product descriptions, LORE report definitions and expedition methods.
- Find information on data access, quality, citation, licensing and file formats.


## Run locally

Install [Quarto](https://quarto.org/docs/get-started/), then run from the repository root:

```sh
cd solid-carbon-data-handbook
quarto preview
```

To render the static site without starting a preview server, run `quarto render` from the handbook directory. Output is written to `docs/`. The embedded map and 3D viewer use their online URLs.

## Deployment

GitHub Pages uses **GitHub Actions** as its source. `.github/workflows/publish.yml` renders the handbook and deploys it alongside the map and 3D viewer. Publishing directly from the repository branch does not render the handbook.

## Project layout

| Path | Purpose |
|---|---|
| `_quarto.yml` | Website navigation and render configuration |
| `index.qmd` | Introduction |
| `sections/` | Main pages, including data access, quality and publications |
| `types/` | IODP/ODP product descriptions included in the Data Products page |
| `_lore-report-details.qmd` | Shared LORE report and methods rendering |
| `data/` | Hole metadata, coverage, links, report descriptions and methods sources |
| `templates/` | Templates for data sources and publications |
| `js/` | Publication page rendering |
| `images/`, `style.css` | Images and site styling |
| `docs/` | Rendered output |

See the [data file README](data/README.md) for details about the report descriptions, methods sources and coverage files.

To add or remove a publication, edit [`data/publications.json`](data/publications.json). The [publication template](templates/publication-template.json) and [data file README](data/README.md#publications) explain the fields, tags, and citation.

[`templates/data-source-template.md`](templates/data-source-template.md) lists the handbook sections used to document a data source. For an IODP/ODP product, add its description under `types/` with calls to `renderProductLinks` and `renderLoreReports` using its LORE report codes, then include it in a collapsed callout under the IODP/ODP heading in `sections/4-data-products.qmd`. Add other source products under their own headings on that page.

Add standalone pages under `sections/` and add them to the sidebar in `_quarto.yml`. Files whose names begin with `_` are not rendered as standalone pages.

## Data sources and status

The handbook links to ODP/IODP data and expedition publications as well as other research sources. It is incomplete; sections marked as awaiting expert review have not yet been checked by a specialist.

## Related projects

- [Data Explorer map](../README.md)
- [3D viewer](../3d/README.md)
