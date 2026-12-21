# Handbook data files

## Publications

`publications.json` is an array of objects used by the Science and Publications page. Add, change, or remove an object to update the collection. [`../templates/publication-template.json`](../templates/publication-template.json) contains an example object.

| Field | Content |
|---|---|
| `title` | Publication title |
| `authors` | Nonempty array of author names in publication order |
| `date` | Publication date in `YYYY`, `YYYY-MM`, or `YYYY-MM-DD` format |
| `type` | Publication type |
| `venue` | Journal, publisher, or institution |
| `doi` | DOI without the `https://doi.org/` prefix, or an empty string |
| `url` | HTTP or HTTPS link used for the title |
| `citation` | Complete APA-style plain-text citation, including the DOI or repository URL |
| `tags` | Nonempty array of distinct areas of interest |

All fields except `doi` are required. The list sorts by `date`, newest first, with ties sorted by title. A citation's year may differ from the date used for sorting. The page displays and copies the `citation` text and links each DOI through the DOI resolver.

The collection covers publications directly connected to Solid Carbon or its funding; magazine articles and conference papers without DOIs are excluded. Each publication contributes a total weight of one to the chart, divided equally among its tags. The page reads the file at runtime and reports invalid or unavailable data.

## LORE report descriptions

`lore-report-descriptions.json` is the machine-readable source used by the Data Products page to show LORE's “About this report” descriptions, report references, and field definitions. It includes all 57 distinct report titles. The two legacy SRM report codes are included as aliases, so the JSON has 59 keys. The handbook shows each SRM description once and labels both its current and legacy codes.

The top-level `reports` object is keyed by LORE report codes when identifiable from the source material. Each entry contains:

- `title`: the report title shown in LORE
- `description`: the report description paragraphs
- `references`: objects with `text` and `url` fields
- `definitions`: field names and their LORE definitions

Descriptions and field definitions are displayed as quotations attributed to LORE. Report codes correspond to the codes passed to the rendering functions in product descriptions under `types/`. Matching entries appear automatically, with field definitions collapsed.

## Expedition methods sources

`expedition-methods.json` stores one official expedition-specific methods source for each expedition represented in the 24 priority holes. In each product description, the shared LORE rendering checks `coverage.csv` and shows a methods link only for expeditions and holes with non-zero records for that report. When a dedicated Methods chapter is unavailable, the source is labeled accordingly; Expedition 328 links to its official Preliminary Report.

The links point to general expedition methods chapters, not individual instrument or analysis subsections.

## Data links and record counts

The Data Products page displays links only for hole-and-report pairs with a positive, error-free `n_records` value in `coverage.csv`. A count of `0` indicates no records were found in that check; a missing count or failed check means availability is unknown, not that there are no records. Broader-scope links are not shown without matching per-hole coverage. The files are separate: `coverage.csv` describes record counts, while `links.csv` contains generated data URLs, which do not by themselves establish availability.

The `holesum`, `coresum`, `sectsum`, and `coretypesum` counts for the 24 priority holes were checked against LORE on December 17, 2026 using guest access. Counts exclude the report header and reflect the returned rows; other reports with missing counts remain unverified.

On the same date, missing priority-hole coverage was checked with LORE's guest services for `holesumlist`, `piecelog`, `pxrf`, `xrfsum`, `microimg`, `tsimage`, `icpaes`, `pwb`, `pwc`, `srmsection`, `srmdiscrete`, `tor`, `penetrate`, `sranl`, `personalsamples`, `shipboardsamples`, and `mixedsamples`. Existing coverage was preserved. The LORE working-set counts identify retrieved tests; summary counts exclude column headings, and the personal, shipboard and mixed sample reports count grouped report rows rather than individual samples. `holesumlist` counts its displayed field rows for each hole. Zero counts reflect guest-access results at the time of the check and may not include restricted data.

The `opsholesumry` count for each priority hole was checked against the displayed hole drilling summary in LORE with guest access on December 17, 2026. Counts exclude the report header and may exceed one row per hole.

LORE currently lists Torvane, penetrometer, source rock analysis and JR6 discrete reports as `tor`, `penetrate`, `sranl` and `spinner`, respectively. The supplied report descriptions use the older codes `torvane`, `pen`, `sra` and `jr6discrete`. MAD containers and affine and splice reports remain unverified at hole level and have aggregate or specialized report semantics.
