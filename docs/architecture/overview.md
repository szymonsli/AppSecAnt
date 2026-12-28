# Architecture overview

## Current implementation

The backend is a small FastAPI application served locally by Uvicorn. Its only custom endpoint is `GET /health`, which returns a JSON status. Python smoke tests exercise the application in process. Independent Playwright API tests exercise the running HTTP service.

## Planned direction

Appsecant is intended to become a multi-tenant document management system with role-based access and AI-powered features. Future stages will explore security testing, threat modeling, secure delivery, cloud security, and evaluation of LLMs and agents. The owner will implement these capabilities incrementally.

## Open decisions

Persistence, identity and authorization design, tenant isolation, deployment topology, and AI integration choices remain open. Evaluate them as their learning stages begin and record significant decisions in ADRs.
