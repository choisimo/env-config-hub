# Config Hub

GitOps-based environment variable and configuration management for microservices. Securely manage per-environment variables, sync typed manifests to Git, and integrate with GitHub for workflows.

## Overview
- **Monorepo**: React (Vite + TypeScript) frontend.
- **UI Kit**: shadcn-ui + Tailwind CSS.
- **Authentication & Data**: Supabase for authentication and user-profile storage, with a fallback to local mock data.
- **GitHub Integration**: Link repositories, and read/write configuration manifests using the GitHub API.
- **Core Features**:
  - Project and environment selection.
  - Table-based variable editing with type hints.
  - Manifest schema validation and synchronization with Git.
  - Workspace-based access control.

## Architecture
- **Frontend**: A Vite-based React Single Page Application (SPA) located in the `src/` directory.
- **Data Layer**: The application uses a Supabase client (`src/integrations/supabase`) for backend services, and includes mock data (`src/data/mockData.ts`) for standalone operation.
- **GitHub Service**: All interactions with the GitHub API are handled by the `src/services/githubService.ts`.
- **Type Definitions**: Shared type definitions for the application are located in `src/types/`, covering both configuration and GitHub-related structures.
- **UI Components**: Reusable UI components are organized in `src/components/`.
- **Pages**: Application pages are found in `src/pages/`.

## Development
To get started with development, follow these steps:
```sh
npm install
npm run dev
```
You will also need to create a `.env` file with the following environment variables for Supabase integration:
- `VITE_SUPABASE_URL=`
- `VITE_SUPABASE_ANON_KEY=`

## Deployment
The application can be deployed to any platform that supports Node.js. Ensure that you configure the necessary environment variables and any required OAuth or App credentials for production use.

## Security and Compliance
- The project contains no external brand assets. All public assets are neutral and generic.
- A continuous integration (CI) pipeline is configured to block any commits that contain forbidden brand terms. See `.github/workflows/brand-scan.yml` for more details.

## PRD Documents
Product Requirement Documents (PRDs) for various features are available in the `PRD/` directory:
- **Authentication**: `PRD/auth.md`
- **Onboarding**: `PRD/onboarding.md`
- **GitHub Integration**: `PRD/github-integration.md`
- **Data Layer (Supabase)**: `PRD/data-layer.md`

## Contributing
- Follow the [Conventional Commits](httpshttps://www.conventionalcommits.org/) specification for commit messages.
- Ensure that type checks and linting pass before submitting a pull request.

## License
This project is licensed under the MIT License.
