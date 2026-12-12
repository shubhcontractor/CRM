# Segment Name (`segments/<segment-name>/`)

> **Phase:** Phase X · **Status:** Planned / Active  
> **Owner Team:** e.g., Sales / Accountant / Dispatch / Admin

## 1. What This Segment Owns (Single Source of Truth)
- Plain-language bullet list of data and business workflows owned exclusively by this folder.

## 2. Folder Contents
- `index.ts` — Public front door (the only file other segments may import)
- `screens/` — Mobile-first React/Next.js screens for this segment
- `logic/` — Business rules, validation, and use cases
- `data/` — PostgreSQL schema (`<segment>.*`) and repository queries
- `integrations/` — External system adapters owned by this segment (or "None")
- `tests/` — Segment unit and integration tests

## 3. Screens
- List of screens and which roles can access them.

## 4. Data Tables (`<segment>.*`)
- List of PostgreSQL tables owned by this segment.

## 5. Front Door API (`index.ts`)
- Exact exported functions/types that other segments are allowed to call.

## 6. Events
- **Emits:** list of domain events published to `core/events`
- **Subscribes to:** list of events from other segments this segment reacts to

## 7. Business Rules & Constraints
- Key rules (e.g., "One SKU per product", "Every call requires a follow-up date", "Read-only across segments").
