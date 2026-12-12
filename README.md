# Realish Agritech CRM

Custom-built B2C CRM for **Realish Agritech** following the [Realish CRM Blueprint v1.0](s:/DOOC%20MYSY/NPTEL/Realish_CRM_Blueprint.pdf) — structured as a **modular monolith** with strict per-segment folder isolation.

## Architecture Overview

- **One application, one login, one database (PostgreSQL)** — installable on mobile phones and desktop browsers as a PWA.
- **10 isolated business segments** under [`segments/`](./segments/):
  `leads`, `sales`, `customers`, `communication`, `finance`, `dispatch`, `inventory`, `marketing`, `reports`, `connections`.
- **Small shared [`core/`](./core/)**: authentication, 8-role RBAC, user list, mobile-first design kit, PostgreSQL connection, immutable audit log, internal event bus, background job queue, and multi-language labels.
- **Ownership guide**: See [`SEGMENT_MAP.md`](./SEGMENT_MAP.md) for which segment owns each piece of data and how change requests are routed.

## Quick Start (Local Development)

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```
   By default, `DATABASE_URL=pglite://./.realish-data/pg` runs embedded PostgreSQL locally without requiring a separate server. For a dedicated PostgreSQL server, set `DATABASE_URL=postgresql://realish:realish_dev_password@localhost:5432/realish_crm`.

2. Install dependencies, migrate, and seed Phase 0 data:
   ```bash
   npm install
   npm run db:migrate
   npm run db:seed
   ```

3. Run the app & tests:
   ```bash
   npm run dev
   npm test
   ```

## Production Deployment (Docker + PostgreSQL + HTTPS)

```bash
docker compose up -d --build
```
- **PostgreSQL 16** runs with persistent storage.
- **Caddy** handles automatic HTTPS TLS termination (see `Caddyfile`).
- **Backups**: Use `scripts/backup-db.sh` (Linux) or `scripts/backup-db.ps1` (Windows) for daily automated dumps with off-server copy hooks, and `scripts/restore-db.sh` to verify restoration.

## Phase Roadmap

- **Phase 0 (Foundation — Complete):** Segment structure, `SEGMENT_MAP.md`, README template, Login & 8 Roles, Mobile-first Design Kit, Clean Product Catalog (`inventory`), Audit Log, DB/HTTPS/Backup setup.
- **Phase 1 (No Lost Leads — Complete):** WhatsApp API, MQ IVR webhook, Walk-in entry, Round-robin assignment, Phone deduplication, 3-tap call logging, Farmer 360° timeline, Kylas import.
- **Phase 2 (Order to Delivery — Complete):** Proforma Invoice (PI), Accountant billing queue, Dispatch packing & Bigship/transport/own-vehicle booking, Auto WhatsApp tracking, COD reconciliation.
- **Phase 3 (Stock & Connections — Complete):** Warehouse stock tracking & transfers, Incentive & Service website sync, Tally XML integration.
- **Phase 4 (Insight — Complete):** Meta Ads ROI, Owner 4-dimension analytics dashboard, Scheduled WhatsApp/email summaries.
- **Phase 5 (Improve — Active):** Team change-request board (`core/improvements`), seasonal crop / spare-part / repeat-purchase WhatsApp automations, and live English / Gujarati / Hindi labels.
