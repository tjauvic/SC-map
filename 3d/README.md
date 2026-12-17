# Solid Carbon 3D Explorer

## Overview

An interactive viewer for the Solid Carbon seafloor and borehole observatory models. Created to help those new to the solid carbon project better understand the scale and setting of the carbon injection demonstration. It uses [model-viewer](https://modelviewer.dev/) and plain JavaScript to display local GLB models in the browser; there is no build step.

## View online

[Open the 3D viewer](https://tjauvic.github.io/SC-map/3d/)

![The 3D seafloor model with borehole labels, dimensions and basement layers](../assets/screenshots/3d.png)

## Features

- Switch between to-scale and 5× vertically exaggerated seafloor models.
- Use camera presets for the overview, basement layers, injection site and monitoring site.
- Show or hide the water, sediment and basement layers.
- Explore the CORK at Hole 327-U1362A and select pins for information about installed and planned tools.

## Run locally

From the repository root, start a local web server:

```sh
python3 -m http.server 8000
```

Open [http://localhost:8000/3d/](http://localhost:8000/3d/). Serve the repository rather than opening the page directly so the viewer can load its models and other files. An internet connection is needed for model-viewer and fonts.

## Project layout

| Path | Purpose |
|---|---|
| `index.html`, `css/viewer.css` | Viewer page and styles |
| `js/models.js` | Model configuration and camera presets |
| `js/viewer.js` | Model selection, viewer controls and compass |
| `js/layer-toggles.js`, `js/seafloor-overlay.js` | Layer visibility, labels and dimensions |
| `js/cork-tools.js`, `js/cork-pins.js` | CORK tool information and interactive pins |
| `*.glb` | Seafloor and CORK models |
| `tools/` | Images shown in tool information panels |
| `build/` | Model-building assets such as textures |

## Data sources and status

The viewer illustrates the seafloor and CORK infrastructure for the [Solid Carbon](https://solidcarbon.ca/) project. The 5× model exaggerates vertical dimensions; consult its on-screen scale note when interpreting it.

## Related projects

- [Data Explorer map](../README.md)
- [Solid Carbon Data Handbook](../solid-carbon-data-handbook/README.md)
