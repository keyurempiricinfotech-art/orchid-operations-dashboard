# Contributing

Thank you for contributing to the Automation Testing repository.

## Working agreement

1. Link work to the appropriate Jira task before starting.
2. Create a short-lived branch with a descriptive name.
3. Keep each change focused on one objective.
4. Add or update relevant tests and documentation.
5. Open a pull request with verification notes and any known limitations.

## Branch and commit guidelines

Use clear names such as:

- `feature/environment-setup`
- `docs/update-project-overview`
- `fix/provisioning-validation`

Write concise commit messages in the imperative form, for example: `Add repository provisioning checks`.

## Pull requests

A pull request should include:

- a short summary of the change;
- the related Jira issue or project context;
- testing or validation performed;
- screenshots, logs, or example outputs when useful;
- any follow-up work that remains.

Do not include credentials, access tokens, client secrets, or confidential client data.

## Review checklist

Before requesting review, confirm that:

- the change matches the stated requirement;
- automated and relevant manual checks pass;
- failure paths and idempotency are considered;
- links and documentation are accurate;
- no sensitive data is committed.
