// Template rendering for scheduled reports.

const TEMPLATES = ["standard-daily", "standard-weekly", "executive-summary"];

async function renderTemplate(name, window) {
  if (!TEMPLATES.includes(name)) {
    throw new Error(`unknown report template: ${name}`);
  }
  return { name, window, body: "…" };
}

module.exports = { renderTemplate };
