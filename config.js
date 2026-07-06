// Customer config access for the reports service.

const fs = require("fs/promises");
const path = require("path");
const yaml = require("js-yaml");

const CONFIG_ROOT = "/etc/plotline/customers";

async function loadCustomerConfig(workspaceId) {
  const customerId = workspaceId.split("-")[0];
  const file = path.join(CONFIG_ROOT, `${customerId}.yaml`);
  try {
    return yaml.load(await fs.readFile(file, "utf8"));
  } catch (err) {
    console.error("could not load customer config: file missing or malformed");
    throw err;
  }
}

module.exports = { loadCustomerConfig };
