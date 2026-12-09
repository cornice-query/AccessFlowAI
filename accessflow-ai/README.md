# AccessFlow AI

A classical-light-theme, interactive hackathon demo that guides users through a fictional scholarship application in clear, manageable steps.

## Features

- Dashboard overview and interactive four-step application flow
- Fictional personal details form with validation
- Document checklist with live statuses
- Eligibility explanation examples that clearly disclaim real eligibility decisions
- Instruction explainer with predefined demo responses (no live AI/API dependency)
- Step completion and progress dashboard
- Accessibility controls for text size, reading width, and reduced motion
- Privacy page and confirmed reset/clear-demo-data action
- Responsive layout and keyboard-focus styling

## Tech stack

- Next.js App Router
- React
- TypeScript
- CSS (custom design system; no UI framework or API key required)

## Run locally

Requires Node.js 18.18 or later (Node.js 20+ recommended).

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

Vercel can deploy this project with the default Next.js settings. Import the Git repository, keep the framework preset as Next.js, and deploy.

## Important demo limitations

- The scholarship content is fictional and for demonstration only.
- The instruction explainer uses local predefined examples and does not connect to a live AI model.
- No application is actually submitted and no data is sent to an external AI service by the UI.
- The app does not verify real eligibility, official deadlines, or provider policies.
- Accessibility controls demonstrate useful preferences but do not constitute an accessibility certification.

## Before using in production

Add a real AI integration only behind a server-side API route, document what input is sent to the model, avoid transmitting sensitive form answers, validate outputs against source text, and conduct accessibility testing with users who have diverse needs.
