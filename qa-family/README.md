# qa-family

Start the site without Supabase keys (on-device mode), then run from the repository root:

```
node qa-family/buttons.mjs http://localhost:8080
node qa-family/journeys.mjs http://localhost:8080
node qa-family/sweep.mjs http://localhost:8080
node qa-family/a11y.mjs http://localhost:8080      # keyboard, dialogs, reduced motion, GSAP motion
```

The URL is optional. Screenshots go to `qa-family/shots/`. Requests to Supabase are blocked on purpose.
First run on a machine: `npx playwright install chromium`.

`QA_WIDTH=390` (or 1440) runs buttons.mjs for one size only; both sizes take more than 10 minutes.
