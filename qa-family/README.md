# qa-family

Start the site without Supabase keys (on-device mode), then run from the repository root:

```
node qa-family/buttons.mjs http://localhost:8080
node qa-family/journeys.mjs http://localhost:8080
node qa-family/sweep.mjs http://localhost:8080
```

The URL is optional. Screenshots go to `qa-family/shots/`. Requests to Supabase are blocked on purpose.
First run on a machine: `npx playwright install chromium`.
