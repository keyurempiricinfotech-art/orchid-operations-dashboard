function buildProjectSummary(overrides = {}) {
  const base = {
    projectSlug: "orchid-operations-dashboard",
    client: "Orchid Systems",
    projectName: "Operations Dashboard",
    jiraProject: "OOD",
    startDate: "2026-07-13",
    status: "ready-for-testing"
  };

  return { ...base, ...overrides };
}

module.exports = { buildProjectSummary };
