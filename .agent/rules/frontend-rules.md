---
trigger: always_on
---

# Frontend Rules

## Stack
- React + TypeScript + Vite
- ES Modules only
- Styling: SCSS (Clear class naming, separate file for every page/feature)
- Animations: Framer Motion for page and component transitions

## Structure
- `src/app/`: `App.tsx`, `main.tsx`, `routes/index.tsx`
- `src/features/[domain]/`:
  - `api/`: API calls
  - `components/`: UI components
  - `pages/`: Views
  - `styles/`: CSS
  - `types/`: TS types
- `src/components/`: Reusable global components
- `src/layouts/`: Page layouts
- `src/hooks/`: Custom hooks
- `src/services/`: Axios, Socket.io
- `src/store/`: State management
- `src/config/`: App config
- `src/types/`: Global types
- `src/utils/`: Helpers

## Workflow
1. `types`
2. `api`
3. `components`
4. `page`
5. `route`
6. `store` (if needed)
7. `tests` (Always write corresponding tests for every implementation)
8. `README` (Document the implementation with the date)
9. `Delivery`

## Testing
- `tests/components/`
- `tests/pages/`
- `tests/api/`

## Running the App
- Always use Doppler to inject environment variables: `doppler run -- npm run dev`

