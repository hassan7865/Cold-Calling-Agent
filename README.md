# Cold Calling Agent

Outbound sales workspace with a FastAPI backend and a Next.js dashboard for managing prospects, campaigns, and call activity.

## Overview

Operators authenticate into the UI, work prospects through a status pipeline, run campaigns, and review reports. The API owns auth (JWT cookies), PostgreSQL data, and in-process async jobs. Domain models also cover calls, emails, LinkedIn touches, meetings, and CRM types used by the product surface.

## Features

- Auth: register / login with cookie-based JWT access and refresh tokens
- Prospects: create and track leads (`new` → `researched` → `contacted` → `meeting_booked` / nurture / disqualified)
- Campaigns: draft, activate, pause, and complete outreach campaigns
- Dashboard UI routes for calls, prospects, campaigns, and reports
- Optional demo seed script for local sample data
- Health endpoint and structured request logging

## Stack

| Layer | Tech |
| --- | --- |
| API (`coldcall-api`) | Python 3.11+, FastAPI, SQLAlchemy 2 (async), Alembic, PostgreSQL, Pydantic Settings, Uvicorn |
| UI (`coldcall-ui`) | Next.js 16, React 19, TypeScript, TanStack Query, Axios, Tailwind CSS, Radix / shadcn-style UI |

## Structure

```
coldcall-api/     # FastAPI app (routers, services, models, schemas, migrations)
coldcall-ui/      # Next.js App Router dashboard
```

API layout: `main.py`, `core/`, `dependencies/`, `models/`, `schemas/`, `services/`, `routers/`, `migrations/`, `scripts/`.

UI layout: `app/(auth)`, `app/(dashboard)`, `components/`, `lib/`, `context/`, `types/`.

## How to run

### API

```bash
cd coldcall-api
cp .env.example .env   # if present; otherwise set DATABASE_URL, JWT, and app settings
uv sync
uv run alembic upgrade head
uv run uvicorn main:app --reload
# optional: uv run python scripts/seed_demo.py
```

### UI

```bash
cd coldcall-ui
npm install
# NEXT_PUBLIC_API_URL=http://localhost:8000/api
npm run dev
```

Keep database credentials and JWT secrets in local env files — do not commit them.
