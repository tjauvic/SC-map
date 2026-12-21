const summary = document.getElementById("publication-summary");
const list = document.getElementById("publication-list");

const colors = [
  "#176b7b", "#d0a11b", "#405979", "#bc6d4f", "#66866c",
  "#846d8d", "#6698a0", "#956b48", "#a5807b", "#7d8452"
];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function validate(publications) {
  if (!Array.isArray(publications)) throw new Error("The publication file must contain an array.");
  const ids = new Set();
  for (const [index, item] of publications.entries()) {
    const label = `Publication ${index + 1}`;
    if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`${label} must be an object.`);
    for (const field of ["title", "date", "url", "type", "venue", "citation"]) {
      if (typeof item[field] !== "string" || !item[field].trim()) throw new Error(`${label} needs a ${field}.`);
    }
    if (!/^\d{4}(?:-(?:0[1-9]|1[0-2])(?:-(?:0[1-9]|[12]\d|3[01]))?)?$/.test(item.date)) {
      throw new Error(`${label} has an invalid date: ${item.date}.`);
    }
    if (item.date.length === 10 && new Date(`${item.date}T00:00:00Z`).toISOString().slice(0, 10) !== item.date) {
      throw new Error(`${label} has an invalid calendar date: ${item.date}.`);
    }
    const url = new URL(item.url);
    if (!["https:", "http:"].includes(url.protocol)) throw new Error(`${label} needs an HTTP(S) URL.`);
    for (const field of ["authors", "tags"]) {
      if (!Array.isArray(item[field]) || !item[field].length ||
          item[field].some(value => typeof value !== "string" || !value.trim())) {
        throw new Error(`${label} needs at least one nonempty ${field} entry.`);
      }
    }
    if (new Set(item.tags.map(tag => tag.toLowerCase())).size !== item.tags.length) {
      throw new Error(`${label} contains duplicate tags.`);
    }
    for (const field of ["doi"]) {
      if (item[field] !== undefined && typeof item[field] !== "string") throw new Error(`${label} has an invalid ${field}.`);
    }
    const id = (item.doi || item.url).toLowerCase();
    if (ids.has(id)) throw new Error(`${label} duplicates another DOI or URL.`);
    ids.add(id);
  }
}

function renderSummary(publications) {
  summary.replaceChildren();
  if (!publications.length) {
    summary.textContent = "No publications have been added yet.";
    return;
  }
  const weights = new Map();
  for (const item of publications) {
    for (const tag of item.tags) weights.set(tag, (weights.get(tag) || 0) + 1 / item.tags.length);
  }
  const groups = [...weights].sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));
  const container = element("div", undefined, "publication-chart");
  const chart = element("div", undefined, "publication-pie");
  chart.setAttribute("aria-hidden", "true");
  let position = 0;
  const stops = groups.map(([, weight], index) => {
    const start = position;
    position += weight / publications.length * 100;
    return `${colors[index % colors.length]} ${start}% ${position}%`;
  });
  chart.style.background = `conic-gradient(${stops.join(", ")})`;
  const legend = element("ul", undefined, "publication-legend");
  for (const [index, [tag, weight]] of groups.entries()) {
    const row = element("li");
    const swatch = element("span", undefined, "publication-swatch");
    swatch.style.backgroundColor = colors[index % colors.length];
    swatch.setAttribute("aria-hidden", "true");
    row.append(swatch, document.createTextNode(`${tag}: ${(weight / publications.length * 100).toFixed(1)}%`));
    legend.append(row);
  }
  container.append(
    element("p", `${publications.length} publications; shares are weighted by tags.`, "publication-chart-caption"),
    chart,
    legend
  );
  summary.append(container);
}

function copyCitationButton(item) {
  const container = element("div", undefined, "publication-copy");
  const button = element("button", "Copy citation", "publication-copy-button");
  button.type = "button";
  button.setAttribute("aria-label", `Copy citation for ${item.title}`);
  const status = element("span", "", "publication-copy-status");
  status.setAttribute("role", "status");
  button.addEventListener("click", async () => {
    button.disabled = true;
    status.textContent = "";
    try {
      if (!navigator.clipboard || !navigator.clipboard.writeText) {
        throw new Error("Clipboard access is unavailable in this browser or context.");
      }
      await navigator.clipboard.writeText(item.citation);
      status.textContent = "Citation copied.";
    } catch (error) {
      console.error("Could not copy citation:", error);
      status.textContent = "Could not copy. Select the citation text and copy it manually.";
    } finally {
      button.disabled = false;
    }
  });
  container.append(button, status);
  return container;
}

function renderList(publications) {
  list.replaceChildren();
  if (!publications.length) {
    list.textContent = "No publications have been added yet.";
    return;
  }
  const ordered = [...publications].sort((a, b) =>
    b.date.localeCompare(a.date) || a.title.localeCompare(b.title));
  for (const item of ordered) {
    const article = element("article", undefined, "publication-entry");
    const heading = element("h3");
    const link = element("a", item.title);
    link.href = item.url;
    heading.append(link);
    article.append(heading, element("p", item.citation, "publication-citation"), copyCitationButton(item), element("p", `${item.date} · ${item.type}`));
    if (item.doi) {
      const doi = element("p", "DOI: ");
      const doiLink = element("a", item.doi);
      doiLink.href = `https://doi.org/${encodeURI(item.doi)}`;
      doi.append(doiLink);
      article.append(doi);
    }
    const tags = element("ul", undefined, "publication-tags");
    tags.setAttribute("aria-label", "Areas of interest");
    for (const tag of item.tags) tags.append(element("li", tag));
    article.append(tags);
    list.append(article);
  }
}

async function loadPublications() {
  const response = await fetch(new URL("../data/publications.json", import.meta.url));
  if (!response.ok) throw new Error(`Could not load publications (HTTP ${response.status}).`);
  const publications = await response.json();
  validate(publications);
  renderSummary(publications);
  renderList(publications);
}

loadPublications().catch(error => {
  console.error("Publication loading failed:", error);
  summary.textContent = `Unable to load publication summary: ${error.message}`;
  list.textContent = "Unable to load the publication list. Please check the publication data and reload.";
});
