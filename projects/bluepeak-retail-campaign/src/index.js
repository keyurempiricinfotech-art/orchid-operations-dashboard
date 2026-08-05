function buildProjectSummary(overrides = {}) {
  const base = {
    projectSlug: "bluepeak-retail-campaign",
    client: "BluePeak Commerce",
    projectName: "Retail Campaign Site",
    jiraProject: "BRC",
    startDate: "2026-07-16",
    status: "ready-for-testing"
  };

  return { ...base, ...overrides };
}

module.exports = { buildProjectSummary };
