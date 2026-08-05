function buildProjectSummary(overrides = {}) {
  const base = {
    projectSlug: "northstar-customer-web-hub",
    client: "Northstar Digital",
    projectName: "Customer Web Hub",
    jiraProject: "NCWH",
    startDate: "2026-07-10",
    status: "ready-for-testing"
  };

  return { ...base, ...overrides };
}

module.exports = { buildProjectSummary };
