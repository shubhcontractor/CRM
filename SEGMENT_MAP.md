# Realish Agritech CRM — Segment Map

> **Golden Rule:** One piece of data or business process lives in **exactly one segment**.  
> Before writing any code, find the owning segment here, read its `README.md`, and keep changes inside that folder.

---

## Segment Ownership Table

| Segment | Folder | Owns (Single Source of Truth) | Connects To | Phase | Example Change Request |
| :--- | :--- | :--- | :--- | :---: | :--- |
| **Core** | `core/` | Login, sessions, 8 user roles, user list, design kit, DB connection, audit log, event bus, background job queue, i18n labels | Shared foundation (kept intentionally small) | 0 (Active) | "Add a new role permission or change phone button layout" |
| **Inventory** | `segments/inventory/` | **Product catalog** (unique SKU, canonical name, price, GST, warranty, legacy alias mappings), stock per warehouse, warehouse transfers, low-stock alerts | Reacts to `order.shipped` / `order.rto` (Active) | 0 & 3 (Active) | "Add the new 480D weeder" |
| **Leads** | `segments/leads/` | Lead capture from all channels, duplicate check by phone, round-robin assignment, Kylas one-time import | Communication (incoming WhatsApp/IVR) | 1 (Active) | "Assign IVR leads only to Gujarati-speaking staff" |
| **Sales** | `segments/sales/` | Pipeline stages, follow-ups, daily/overdue reminders, three-tap call outcomes, lost reasons, conversion | Leads, Customers, Finance (`index.ts` front doors) | 1 (Active) | "Add a stage called Demo Scheduled" |
| **Customers** | `segments/customers/` | Farmer 360° profile (name, phones, village, district, crop, land size) and complete activity timeline | All segments append timeline entries via front door / events | 1 (Active) | "Record which crop the farmer grows" |
| **Communication** | `segments/communication/` | WhatsApp Business API (Meta), MQ IVR webhooks, approved message templates, call logs & recordings, auto tracking messages | Meta WhatsApp API, MQ IVR | 1 (Active) / 2 (Auto tracking) | "Change the tracking message wording" |
| **Finance** | `segments/finance/` | Proforma Invoice (PI), advance & COD amounts, payment records, Tally bill number/file, COD reconciliation, Tally XML/sync | Tally | 2 & 3 (Active) | "Show GST separately on the PI" |
| **Dispatch** | `segments/dispatch/` | Packing queue, Bigship booking (COD), transport/own-vehicle entries (urgent prepaid), tracking links, delivery & RTO status | Bigship | 2 (Active) | "Add a new transporter option" |
| **Marketing** | `segments/marketing/` | Campaign/ad source on each lead, ad spend, leads-to-sale ROI | Meta Ads API (Active) | 4 (Active) | "Show cost per sale by campaign" |
| **Reports** | `segments/reports/` | Owner dashboard and all cross-segment analytics (strictly read-only across segments) | Reads from all segments; never mutates them | 4 (Active) | "Add RTO % by salesperson" |
| **Connections** | `segments/connections/` | Outbound links to Realish Incentive website and Service website | Incentive site, Service site | 3 (Active) | "Send warranty date to the service site" |

---

## Segment Independence Rules (Modular Monolith)

1. **Each segment owns its data.** Tables for a segment live in its own PostgreSQL schema (e.g., `inventory.*`, `leads.*`, `finance.*`) and are read/mutated only inside that segment's `data/` folder.
2. **Talk only through the front door (`index.ts`).** Cross-segment calls go strictly through `segments/<name>/index.ts`. Direct imports into another segment's `data/`, `logic/`, `integrations/`, or `screens/` are forbidden (enforced by automated architecture tests).
3. **Chain reactions use the Event Bus.** Segments publish domain events (`order.shipped`, `lead.won`, etc.) via `core/events/`; reacting segments subscribe without modifying the publisher.
4. **Outside systems live in their owner segment.** Meta WhatsApp & MQ IVR in `communication/`, Bigship in `dispatch/`, Tally in `finance/`, Meta Ads in `marketing/`, Incentive & Service sites in `connections/`.
5. **Every segment has a `README.md`.** A one-page plain-language spec kept up to date with every change.
6. **Core stays small.** Only auth, users/roles, design kit, DB connection, audit log, event bus, job queue, and i18n live in `core/`.

---

## Domain Event Catalog

| Event Name | Emitter | Subscribers (Planned / Active) |
| :--- | :--- | :--- |
| `inventory.product_upserted` | `inventory` | `core/audit` |
| `lead.captured` | `leads` | `customers` (timeline), `communication` |
| `lead.assigned` | `leads` | `sales` |
| `lead.won` | `sales` | `finance` (enable PI), `customers` (timeline) |
| `finance.pi_created` | `finance` | `communication`, `customers` |
| `finance.bill_attached` | `finance` | `dispatch` (ready to pack), `customers` |
| `dispatch.order_shipped` | `dispatch` | `communication` (auto WhatsApp tracking), `inventory` (stock down), `customers` |
| `dispatch.order_delivered` | `dispatch` | `communication`, `connections` (incentive + service site), `customers` |
| `dispatch.order_rto` | `dispatch` | `inventory` (restore stock), `finance` (COD adjustment), `customers` |

---

## How a Change Request Works

1. Describe the change in plain words (e.g., *"Show GST separately on the PI"*).
2. Look up the owning segment in this `SEGMENT_MAP.md` (`Finance`).
3. Read `segments/finance/README.md` before touching code.
4. Make changes inside `segments/finance/` only, run `npm test`, and update `segments/finance/README.md`.
5. If a change genuinely spans two segments, explicitly name both and agree on the `index.ts` front door or event contract first.
