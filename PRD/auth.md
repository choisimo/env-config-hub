# PRD: Authentication

Purpose
- Email/social login and session management.

Scope
- `src/contexts/AuthContext.tsx`, `src/components/auth/AuthButton.tsx`, `src/integrations/supabase/*`

Requirements
- Login/logout, session restore
- Protected routes
- Loading states

Design
- Centralize auth state in context
- Route guard HOC
- Token refresh/expiry handling

Testing
- Unit: context state transitions
- Integration: redirect on unauthenticated access
- E2E: login → protected page → logout

Issues/Tasks
- GH-AU-1: AuthContext hardening
- GH-AU-2: Route guards
- GH-AU-3: Session refresh flow
- GH-AU-4: Tests
