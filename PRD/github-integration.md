# PRD: GitHub Integration

Purpose
- Connect GitHub, select repositories, store linkage securely.

Scope
- UI: `src/components/github/*`
- Service: `src/services/githubService.ts`
- Edge: optional proxy via Supabase functions

Requirements
- OAuth connect/disconnect
- List org/user repos with search/filter
- Store selection

Security
- Server-side token storage; rotation flow

Testing
- Mock OAuth and list endpoints
- E2E: connect → select → save → disconnect

Issues/Tasks
- GH-GH-1: OAuth flow wiring
- GH-GH-2: Repo listing with pagination
- GH-GH-3: Persist selection
- GH-GH-4: Rate limit/backoff handling
- GH-GH-5: Tests
