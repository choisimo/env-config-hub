# PRD: Config Hub

Purpose
- Manage environment variables per project/environment.

Scope
- UI: `src/components/config-hub/*`
- Types: `src/types/config.ts`
- Service: `src/services/configService.ts` (to add)

Requirements
- Project select → environment tabs → list/CRUD
- Search/sort/paginate, bulk update
- History mini-log
- RBAC visibility

Design
- Introduce React Query
- Add `configService` with typed endpoints
- Mask secrets with reveal-on-click

Testing
- Unit: table sort/filter, tabs
- Integration: refetch on project change
- E2E: CRUD and permissions

Issues/Tasks
- GH-CH-1: Add configService scaffolding
- GH-CH-2: Integrate React Query and query keys
- GH-CH-3: VariableTable refactor (presentational/container)
- GH-CH-4: Secret masking UX
- GH-CH-5: Unit and E2E tests
