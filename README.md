# Appsecant

Appsecant is a long-term educational and portfolio project exploring application and API security, security test automation, secure software development, DevSecOps, cloud security, and AI security evaluation. The intended application is a multi-tenant document management system with role-based access and AI-powered features.

## Current status

The initial implementation provides a FastAPI `GET /health` endpoint returning `{"status":"ok"}`, a pytest smoke test, and an independent Playwright API smoke test. Business features, authentication, persistence, infrastructure, and AI integrations are planned for later learning stages.

## Codex contributions

Codex created the initial repository skeleton, FastAPI health endpoint, pytest and Playwright smoke tests, dependency configuration, and project documentation, including the agent instructions. Codex also set up Python 3.14 and the project virtual environment, updated the setup instructions, and ran the validation checks. Future work will be developed incrementally by the project owner.

## Technology stack

Python, FastAPI, Uvicorn, pytest, Node.js, TypeScript, Playwright API testing, and Git. Direct Python dependencies are pinned in `backend/pyproject.toml`. Node dependencies are pinned in `tests/package.json` and locked in `tests/package-lock.json`.

## Repository structure

```text
backend/             FastAPI application, Python configuration and tests
frontend/            Reserved for future frontend work
tests/               Playwright API tests and TypeScript configuration
security/            Reserved for security work
infrastructure/      Reserved for infrastructure work
evals/               Reserved for AI evaluations
docs/architecture/   Architecture overview
docs/threat-models/  Reserved for threat models
docs/case-studies/   Reserved for case studies
docs/decisions/      ADR template
.github/workflows/  Reserved for future workflows
```

## Prerequisites

Use Python 3.14 or newer, Node.js 24 with npm, and Git. The commands below use PowerShell from the repository root. No browser binaries are needed for the API tests.

## Set up the Python environment

```powershell
py -3.14 -m venv .venv
./.venv/Scripts/python.exe -m pip install --upgrade pip
./.venv/Scripts/python.exe -m pip install -e './backend[test]'
```

On macOS or Linux, use `python3.14 -m venv .venv` and `./.venv/bin/python` in place of the Windows commands.

## Run the API

```powershell
./.venv/Scripts/python.exe -m uvicorn app.main:app --app-dir backend --host 127.0.0.1 --port 8000
```

Visit `http://127.0.0.1:8000/health`. Stop the server with Ctrl+C.

## Run tests

Run the Python smoke test from the repository root:

```powershell
./.venv/Scripts/python.exe -m pytest -c backend/pyproject.toml backend/tests
```

Install the API test dependencies and check TypeScript:

```powershell
Set-Location tests
npm ci
npm run typecheck
```

With the API running in another terminal, run the API smoke test from `tests/`:

```powershell
npm test
```

The default base URL is `http://127.0.0.1:8000`. To use another local address, set `$env:API_BASE_URL` before running the test. Remove it with `Remove-Item Env:API_BASE_URL` when finished.

## Development direction

Future stages will add document management, identity and access controls, tenant isolation, persistence, security tooling, delivery infrastructure, and AI features as the owner learns each topic. Architectural choices remain open until the relevant stage. See [the architecture overview](docs/architecture/overview.md) and [agent instructions](AGENTS.md).
