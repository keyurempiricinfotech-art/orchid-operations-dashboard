const assert = require("node:assert/strict");
const { buildProjectSummary } = require("../src/index");

const summary = buildProjectSummary();

assert.equal(summary.projectSlug, "orchid-operations-dashboard");
assert.equal(summary.jiraProject, "OOD");
assert.equal(summary.startDate, "2026-07-13");
assert.equal(summary.status, "ready-for-testing");

const override = buildProjectSummary({ status: "workflow-triggered" });
assert.equal(override.status, "workflow-triggered");

console.log("orchid-operations-dashboard: fixture tests passed");
