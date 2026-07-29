# JobBliz Frontend

A React + TypeScript + Tailwind CSS frontend for JobBliz — a job-search productivity tool with browser extension.

## Tech Stack

- **React 18** — UI library
- **TypeScript** — type safety throughout
- **React Router v7** — client-side routing
- **Vite** — dev server and production builds
- **Tailwind CSS v4** — styling
- **TanStack Query** — server-state management
- **Radix UI** — accessible component primitives

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd <repo-root>       # pnpm monorepo root
pnpm install
```

Or if running just the frontend:

```bash
cd artifacts/jobbliz
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
```

Edit `.env`:

```
VITE_API_BASE_URL=http://localhost:8000
```

### 3. Run the development server

```bash
npm run dev
# or from the monorepo root:
pnpm --filter @workspace/jobbliz run dev
```

## Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start dev server (default port 5173) |
| `npm run build` | Production build → `dist/public/` |
| `npm run serve` | Preview the production build |
| `npm run typecheck` | Run TypeScript type-checks |

## Project Structure

```
src/
  components/
    layout/        # AppLayout, InsightsPanel
    navigation/    # Sidebar
    profile/       # Section components (Education, Experience, Skills, Certifications, Social)
    common/        # LoadingSpinner, ErrorState, EmptyState
    ui/            # Radix-based UI primitives (shadcn)
  pages/
    Dashboard/
    Profile/
    Resume/
    Applications/
    Extension/
    Settings/
    Login/
    Register/
    NotFound/
  services/
    api.ts          # Base fetch client (reads VITE_API_BASE_URL)
    authService.ts  # register / login / logout
    profileService.ts
    resumeService.ts
  context/
    AuthContext.tsx  # Auth state provider
  hooks/
    useProfile.ts    # Re-exports TanStack Query profile hooks
  types/
    index.ts         # All shared TypeScript interfaces
```

## Backend API

The frontend expects a FastAPI backend at `VITE_API_BASE_URL` with these endpoints:

| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/auth/register` | Create account, returns JWT |
| POST | `/api/auth/login` | Authenticate, returns JWT |
| GET | `/api/auth/me` | Get current user |
| GET | `/api/profile` | Fetch profile |
| PUT | `/api/profile` | Update profile |
| GET | `/api/profile/completion` | Completion score |
| POST | `/api/profile/analyze` | AI profile analysis |
| POST | `/api/resume/upload` | Upload PDF resume (multipart/form-data) |
| POST | `/api/resume/analyze` | AI resume analysis |
