# Security Policy

## Reporting a vulnerability

Please do not report security vulnerabilities through public GitHub issues.

To report a vulnerability, use the repository's private vulnerability-reporting channel in GitHub Security Advisories:

https://github.com/sanjaysahoo21/scanly/security/advisories/new

Include:

- A description of the issue and affected component.
- Steps to reproduce or a minimal proof of concept.
- Impact and any known mitigations.
- Relevant logs or screenshots, without sensitive credentials or user data.

## Response expectations

We aim to acknowledge valid reports promptly and will work toward a remediation plan based on severity and impact. We may request additional information before disclosure.

## Security precautions

Never commit `.env` files, API keys, database passwords, JWT secrets, private keys, or uploaded user documents. Use `.env.example` for configuration templates and rotate credentials immediately if they are exposed.
