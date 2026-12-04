# Security Skill

## Security rules
- Treat all browser input, uploaded content, and external data as untrusted; validate and normalize it at system boundaries.
- Use parameterized ORM/database operations and avoid constructing SQL from untrusted strings.
- Enforce authorization on the server for every protected operation; never rely on frontend visibility checks.
- Use secure transport and appropriately configured session or token protections for authenticated features.
- Apply least privilege to database accounts, service credentials, and deployment permissions.

## Safe coding practices
- Store secrets in environment or managed secret storage; never commit credentials or expose server secrets to client-side configuration.
- Configure CORS narrowly for known origins and apply rate limits to public endpoints such as contact submission.
- Use safe output handling to prevent injection and cross-site scripting; avoid rendering untrusted HTML.
- Keep dependencies maintained and remove unused packages and permissions.
- Log security-relevant events without recording passwords, tokens, message contents, or unnecessary personal data.
- Return generic external errors while retaining useful, redacted diagnostic details in protected logs.

## Data protection
- Collect only information required for the portfolio's stated purpose and define retention for contact messages.
- Protect personal data in transit and at rest using the platform's supported controls.
- Restrict access to stored messages and provide a process for deletion when no longer needed.
- Keep local environment files out of version control and provide sanitized environment templates when needed.

## Installed security skills
- Use `firebase-security-rules-auditor` only when Firebase Firestore or Cloud Storage security rules are present or Firebase is explicitly added. Review create/update parity, trusted sources for roles and ownership, authorization on every write, field types, and document/file size limits; report findings in the skill's JSON format when an audit is requested.
- The current project uses PostgreSQL and SQLAlchemy, so Firebase rules are out of scope unless the architecture changes. Do not introduce Firebase solely to use the auditor skill.
- If Clerk is added, also follow the `clerk-backend-api` skill's write scope, confirmation, deletion, metadata, and secret-handling requirements.
