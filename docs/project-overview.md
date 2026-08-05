# Project overview

## Objective

The Automation Testing repository is the public source-control home for reusable client-project automation tests and project-provisioning documentation.

## Provisioning workflow

A client-project request can be tracked across the connected delivery systems:

1. A tracker row captures client, project, ownership, dates, and target-state information.
2. GitHub provides the shared project repository and documentation.
3. Jira tracks delivery setup tasks, requirements, reviews, and retrospectives.
4. Microsoft Teams hosts the Automation Testing collaboration channel.
5. Google Drive stores project templates and client documentation.
6. Google Calendar links may be recorded for kickoff and other milestones.

## Core readiness checks

A project provisioning run should validate:

- the repository exists and required files are present;
- the Jira project or selected fallback project is reachable;
- the required Jira tasks exist only once;
- the target Teams channel exists in the selected team;
- Drive folders and Google Docs templates exist only once;
- the Client Project Tracker contains the expected schema and scenario rows;
- generated resource URLs are written back to the tracker.

## Test scenarios

The Client Project Tracker includes representative rows for:

- a valid signed project;
- a valid signed project without an explicit slug;
- a signed project with required fields missing;
- an already provisioned project;
- a project where Teams provisioning failed.

## Idempotency

Before creating a resource, query the target system using the most stable available identifier and exact name. Reuse a verified match rather than creating a duplicate. Store the verified resource ID and URL in the tracker where applicable.
