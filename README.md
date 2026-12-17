# Solid Carbon Data Explorer

## Overview

An interactive map of boreholes, Ocean Networks Canada (ONC) instruments and cables, and proposed monitoring infrastructure in the Cascadia Basin and Clayoquot Slope. It is built with [Leaflet](https://leafletjs.com/) and plain JavaScript; there is no build step.

## View online

[Open the map](https://tjauvic.github.io/SC-map/)

![The map with the legend open, showing boreholes, instruments and cables](assets/screenshots/map.png)

## Features

- Search for boreholes, instruments and data types.
- Filter boreholes by available data and open links to datasets and their sources.
- Explore current and planned instrument locations, cables and map layers.
- Change basemaps and use the legend and help panels.

## Run locally

From the repository root, start a local web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/](http://localhost:8000/). Use a server rather than opening `index.html` directly because the map loads local data files. An internet connection is needed for external libraries, fonts and basemaps.

## Project layout

| Path | Purpose |
|---|---|
| `index.html` | Map page and sidebar |
| `css/map.css` | Map styles |
| `js/boreholes.js`, `js/datalinks.js`, `js/datasources.js` | Borehole records, data links and source references |
| `js/config.js`, `js/map.js` | Filter configuration, map and borehole markers |
| `js/instruments.js`, `js/instrument-catalog.js`, `js/onc-categories.js` | Instrument layers, types and categories |
| `js/cables.js`, `js/marine-protected-area.js`, `js/labels.js` | Cable, protected-area and named-location layers |
| `js/controls.js`, `js/search.js`, `js/borehole-icons.js` | Sidebar controls, search and borehole icons |
| `assets/` | GeoJSON data, icons and screenshots |

## Data sources and status

Data are compiled by [Ocean Networks Canada](https://www.oceannetworks.ca/) for the [Solid Carbon](https://solidcarbon.ca/) project. Seafloor bathymetry is from [GMRT](https://www.gmrt.org/), cable data from ONC's ArcGIS layer, and other basemaps from Esri and OpenStreetMap. Borehole popups provide links to source datasets and publications.

## Related projects

- [3D viewer](3d/README.md)
- [Solid Carbon Data Handbook](solid-carbon-data-handbook/README.md)
