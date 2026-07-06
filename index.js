// Report Builder: renders scheduled PDF/CSV reports and emails them to stakeholders.

const { loadCustomerConfig } = require("./config");
const { renderTemplate } = require("./render");

async function generateReport(workspaceId) {
  const config = await loadCustomerConfig(workspaceId);

  // Reports cover "yesterday" so the full day of data is present.
  const reportDate = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  // TODO: apply customer timezone (config.timezone) to the reporting window
  const windowStart = `${reportDate}T00:00:00Z`;
  const windowEnd = `${reportDate}T23:59:59Z`;

  const template = config.reports.template;
  let rendered;
  try {
    rendered = await renderTemplate(template, { windowStart, windowEnd });
  } catch (err) {
    console.error(`report generation failed for workspace ${workspaceId}: template not found`);
    throw err;
  }

  await deliver(config.reports.recipients, rendered);
  console.log(`report delivered for workspace ${workspaceId} covering ${reportDate}`);
}

async function deliver(recipients, rendered) {
  // SES delivery elided in demo service
}

module.exports = { generateReport };
