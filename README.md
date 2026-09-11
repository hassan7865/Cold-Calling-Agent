# ColdCallingAgent

AI-assisted cold-calling agent with a Python API and a Next.js UI.

## Overview

ColdCallingAgent helps automate and manage outbound cold-call workflows. The API handles agent logic, data, and integrations; the UI provides the operator-facing dashboard.

## Stack

- **API** (`coldcall-api`): Python (FastAPI-style app), Alembic migrations, PostgreSQL
- **UI** (`coldcall-ui`): Next.js, React, TypeScript

## Structure

```
coldcall-api/   # Backend API, models, routers, services
coldcall-ui/    # Next.js frontend
```

## Getting started

### API

```bash
cd coldcall-api
# Install deps (uv / pip per pyproject.toml)
# Configure env for database and API secrets
# Run migrations, then start the app (see main.py / project scripts)
```

### UI

```bash
cd coldcall-ui
npm install
npm run dev
```

Point the UI at your local API via environment variables as defined in the UI project.

## Notes

Keep API keys and credentials in local env files — do not commit secrets.
