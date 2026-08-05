const assert = require("node:assert/strict");
const { buildProjectSummary } = require("../src/index");

const summary = buildProjectSummary();

assert.equal(summary.projectSlug, "bluepeak-retail-campaign");
assert.equal(summary.jiraProject, "BRC");
assert.equal(summary.startDate, "2026-07-16");
assert.equal(summary.status, "ready-for-testing");

const override = buildProjectSummary({ status: "workflow-triggered" });
assert.equal(override.status, "workflow-triggered");

console.log("bluepeak-retail-campaign: fixture tests passed");
