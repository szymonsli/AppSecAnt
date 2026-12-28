# Appsecant agent instructions

## Purpose

Appsecant is a two-year educational and portfolio project for practical application and API security, security testing, secure development, DevSecOps, cloud security, and AI security evaluation. The long-term goal is a multi-tenant document management system with role-based access and AI features. Develop it incrementally with the owner.

## Stack and layout

The current stack is Python 3.14 or newer, FastAPI, Uvicorn, pytest, Node.js, TypeScript, Playwright API testing, and Git. Use the root `.venv` for Python development.

- `backend/` contains the API and Python tests.
- `tests/` contains the independent TypeScript API tests.
- `frontend/`, `security/`, `infrastructure/`, and `evals/` are reserved for later work.
- `docs/` contains architecture, threat models, case studies, and decisions.
- `.github/` contains agent compatibility instructions and a reserved workflows directory.

## Educational mode

- Do not implement future learning tasks unless explicitly requested. Prefer explanations and hints when the owner is learning a topic.
- When reviewing code, explain problems and consequences before proposing solutions. Do not automatically fix review findings unless asked.
- Keep important implementation details visible. Explain significant architectural decisions and security trade-offs.
- Do not treat assistance as evidence that the owner has independently mastered a skill.

## Conventions and testing

- Write code, comments, and documentation in English. Prefer meaningful names, simple explicit code, and Python type hints where appropriate.
- Keep configuration separate from application logic. Avoid unnecessary dependencies and abstractions. Use TypeScript strict mode.
- Add focused tests for changed behavior. Run pytest from `backend/`, and run `npm test` and `npm run typecheck` from `tests/` with the local API running for API tests.
- Validate changes with the relevant checks and report actual results. Never disable tests or security checks to make validation pass.

## Documentation

Keep setup instructions reproducible and distinguish implemented features from plans. Record significant architectural decisions using the ADR template when decisions are actually made.

## Security

- Never commit secrets, credentials, or API keys. Use synthetic data only and avoid production systems and real customer data.
- Keep development services local by default.
- Do not introduce intentionally vulnerable functionality without explicit approval. Document and isolate any approved vulnerable modules.
- Do not weaken existing security controls without explicit approval.
