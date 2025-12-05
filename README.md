# AI Interface Prototype (React + TypeScript + Tailwind)

This scaffold implements the frontend-only prototype requested in the assignment images.
It includes the following implemented features (minimum viable):

## Implemented
- Vite + React + TypeScript project scaffold.
- Tailwind CSS integration (config + PostCSS).
- **Model Selector**: sidebar dropdown fetching from a mock JSON file (`src/data/models.json`).
- **Prompt Editor**: textarea with save/load templates (uses `src/data/templates.json` and localStorage). Copy prompt and copy template JSON actions included.
- **Parameters Panel**: Temperature and Max tokens sliders.
- **Chat / Output Area**: displays prompt -> response (simulated), supports "Copy JSON" and "Download JSON".
- **Theme Toggle**: Light/Dark persisted in localStorage using React Context.
- **Responsive Layout**: Mobile-first design that adapts to desktop (grid layout).
- **Accessibility**: Buttons and inputs use semantic elements and `aria-label` where applicable. Keyboard-focusable controls.
- **Mock data**: `src/data/models.json` and `src/data/templates.json` act as API responses.

## Not included but notes / next steps
- Storybook folder and stories are not fully wired in — you can run `npx sb init` and add stories for components in `src/ui`.
- Figma/XD mockups: add design link and Tailwind mapping in README for grading.
- Deployment: The project can be deployed to Netlify / Vercel. Build with `npm run build`.

## How to run
1. `npm install`
2. `npm run dev` (opens on port 3000 by default)

## Files of interest
- `src/ui/Sidebar.tsx` — Model selector, theme toggle.
- `src/ui/EditorPanel.tsx` — Prompt editor & template save/load.
- `src/ui/ChatPanel.tsx` — Chat area, parameters, copy & download JSON.
- `src/theme/ThemeContext.tsx` — Theme context and persistence.

## README sections required by assignment
- Research: add bullet points about the 3–5 UIs you reviewed and chosen features.
- Design: include Figma link and Tailwind mapping for spacing/typography/colors.
- Development: document mock API setup and known limitations.