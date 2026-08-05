const assert = require("node:assert/strict");
const { buildProjectSummary } = require("../src/index");

const summary = buildProjectSummary();

assert.equal(summary.projectSlug, "northstar-customer-web-hub");
assert.equal(summary.jiraProject, "NCWH");
assert.equal(summary.startDate, "2026-07-10");
assert.equal(summary.status, "ready-for-testing");

const override = buildProjectSummary({ status: "workflow-triggered" });
assert.equal(override.status, "workflow-triggered");

console.log("northstar-customer-web-hub: fixture tests passed");
