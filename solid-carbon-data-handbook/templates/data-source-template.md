# Cross-section data source template

Adding a source is a coordinated documentation change, not just a new link on **Data Access**. Use this checklist to add the source to each relevant section. Keep source-specific content in a collapsed callout so readers can open the source they need and future contributors can add another source block alongside it.

Not every source belongs in every section. When a section is not relevant, do not add an empty callout; make sure the source is covered in discovery, products, access, quality, citation/licensing, and metadata as applicable.

## Checklist

- [ ] **What's New** — Add a dated entry describing the source and the handbook sections updated.
- [ ] **Data Exploration** — Add discovery links or a source-specific table. State clearly what the existing summary table does and does not cover; do not imply external data are included in LORE counts.
- [ ] **Data Products** — Add a source heading and a collapsed callout for each data product or coherent group. Describe what it measures, known coverage, device/deployment associations, and limitations; link to the data and quality guidance.
- [ ] **Data Access** — Add a collapsed source callout with direct links and verified steps for selecting, viewing, or downloading data.
- [ ] **Data Quality** — Add a collapsed source callout describing the source's actual quality indicators, processing choices, and useful checks. Link to the authoritative quality documentation; do not invent quality claims.
- [ ] **Data Citation and Licensing** — Add a collapsed source callout with the source's preferred citation, identifiers, access-date/query details, and verified reuse terms. If terms are unclear, say so and link to the source rather than guessing.
- [ ] **Metadata and File Formats** — Add a collapsed source callout listing metadata and file details needed to interpret and preserve the data.
- [ ] **Science and Publications** — Add relevant publications or a source-specific literature pathway when available.

## Copyable source block

Use the heading appropriate to the page and keep one collapsed callout per source (or per distinct product within a source):

```markdown
## [Data source name]

::: {.callout-note collapse="true" title="[Source name — product or topic]"}

[Explain the information relevant to this section. Keep this content specific to this source.]

[Link to the source's data page, authoritative documentation, or related handbook section.]

:::
```

## Source facts to verify before publishing

Collect these details while reviewing the source. Include only fields relevant to the dataset:

- **Source and dataset:** [Repository/provider, data product, instrument, network, or collection]
- **Site / hole / location:** [Names and stable identifiers]
- **Device / deployment / station:** [Identifiers; note replacements, redeployments, and disconnected devices]
- **Measurements / variables:** [Names as given by the source, with units where available]
- **Coverage:** [Dates, locations, and known gaps; distinguish checked coverage from unknown coverage]
- **Access:** [Direct URL and steps; note account requirements and available formats]
- **Quality:** [Flags, annotations, processing, calibration, known issues, and official documentation]
- **Citation / licensing:** [Preferred citation, DOI or query identifier, access date, and verified terms]
- **Metadata / file format:** [Fields, units, time standard, sampling/resampling, file types, and companion metadata]
- **Last checked:** [YYYY-MM-DD]
