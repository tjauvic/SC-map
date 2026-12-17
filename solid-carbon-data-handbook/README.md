# Solid Carbon Data Handbook

## Overview

A [Quarto website](https://quarto.org/docs/websites/) for discovering, understanding and accessing ODP/IODP core data and other research data for 24 ocean drilling holes of interest to the Solid Carbon project. Created to be a one-stop-shop for researchers to discover and connect a variety of data sources.

## View online

[Open the handbook](https://tjauvic.github.io/SC-map/solid-carbon-data-handbook/)

## Features

- Explore the priority holes with the map and 3D viewer.
- Browse data-product descriptions, LORE report definitions and expedition methods.
- Find information on data access, quality, citation, licensing and file formats.
- Explore core imagery and research publications.

## Run locally

Install [Quarto](https://quarto.org/docs/get-started/), then run from the repository root:

```sh
cd solid-carbon-data-handbook
quarto preview
```

To render the static site without starting a preview server, run `quarto render` from the handbook directory. Output is written to `docs/`. The embedded map and 3D viewer use their online URLs.

## Project layout

| Path | Purpose |
|---|---|
| `_quarto.yml` | Website navigation and render configuration |
| `index.qmd` | Introduction |
| `sections/` | Main pages, including data access, quality and publications |
| `types/` | IODP/ODP product descriptions included in the Data Products page |
| `_lore-report-details.qmd` | Shared LORE report and methods rendering |
| `data/` | Hole metadata, coverage, links, report descriptions and methods sources |
| `images/`, `style.css` | Images and site styling |
| `docs/` | Rendered output |

See the [data file README](data/README.md) for details about the report descriptions, methods sources and coverage files.

To add an IODP/ODP product, add a description under `types/` with calls to `renderProductLinks` and `renderLoreReports` using its LORE report codes. Include the description in a collapsed callout in the IODP/ODP section of `sections/4-data-products.qmd`. Add products from other sources in their own sections of that page. Add new standalone pages under `sections/` and to the sidebar contents in `_quarto.yml`.

## Data sources and status

The handbook links to ODP/IODP data and expedition publications as well as other research sources. It is a living, incomplete document; sections marked as awaiting expert review have not yet been checked by a specialist. Verify interpretation and reuse against the linked sources.

## Related projects

- [Data Explorer map](../README.md)
- [3D viewer](../3d/README.md)
