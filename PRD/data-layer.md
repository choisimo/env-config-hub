# PRD: Data Layer (Supabase)

Purpose
- Safe data model and API layer.

Scope
- `supabase/*`, `src/integrations/supabase/*`

Requirements
- Migration versioning and rollback
- Type safety via generated types

Design
- RLS policies and optional edge functions
- Service layer with retry/backoff

Testing
- Migration apply/rollback in CI
- RLS policy tests

Issues/Tasks
- GH-DL-1: Generate types script and wiring
- GH-DL-2: RLS policy authoring
- GH-DL-3: Service layer error handling
- GH-DL-4: CI for migrations
