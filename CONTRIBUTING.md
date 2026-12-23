# Contributing to Scanly

Thank you for helping improve Scanly. Contributions of code, documentation, tests, bug reports, and design feedback are welcome.

## Before you start

- Search existing issues and pull requests before opening a new one.
- For substantial changes, open or comment on an issue before implementation.
- Keep changes focused and avoid unrelated cleanup.
- Do not commit secrets, environment files, uploaded documents, or database dumps.

## Development setup

1. Fork the repository and clone your fork.
2. Install Docker Desktop, Java 21+, Node.js 20+, and Maven.
3. Copy `.env.example` to `.env` and configure local values.
4. Start the services:

   ```bash
   docker compose up --build
   ```

## Making changes

Create a focused branch:

```bash
git checkout -b fix/short-description
```

For backend changes:

```bash
cd backend
./mvnw test
./mvnw package
```

For frontend changes:

```bash
cd frontend
npm ci
npm test -- --run
npm run build
```

Add or update tests for behavior changes. Run the relevant test suite before opening a pull request.

## Pull requests

- Fill out the pull request template completely.
- Link the issue addressed by the change.
- Include screenshots or recordings for user-interface changes.
- Document configuration or API changes in the README or `docs/`.
- Ensure CI passes.
- Keep commit messages concise and use a conventional prefix where practical, such as `feat:`, `fix:`, `docs:`, or `test:`.

## Good first contribution ideas

- Improve empty, loading, and error states.
- Add validation tests for invoice parsing and duplicate detection.
- Document a setup or deployment workflow.
- Add accessibility improvements.
- Add frontend or API tests.
