# Sber-Invest public interface tests

Run from the LocalSber root.

```bash
npm --prefix qa/playwright ci
(cd qa/playwright && npx playwright install chromium)
npm --prefix qa/playwright test
```

The suite targets https://sber-invest.kz by default. Set `PLAYWRIGHT_BASE_URL`
to run the same public checks against a deployed React App preview. Results
describe the interface at the supplied URL. To tie a run to a release, record
the exact deployed React App commit alongside the results.

| Stage | Interface check |
| --- | --- |
| 1. Homepage | Successful response, visible headline and consultation link, and no horizontal overflow |
| 2. Navigation | Homepage links open the services and courses catalogs |
| 3. Sign-in | The public header opens the sign-in form |
| 4. Consultation | The homepage link opens the consultation page and its contact fields |

Each stage runs on desktop Chromium and an emulated Pixel 7. To run a single
stage, use `npm --prefix qa/playwright test -- --grep 'Stage 3'`. Failure
screenshots and traces are saved under `qa/playwright/test-results/`.

Run account creation, authenticated workflows, sandbox payments, and document
uploads in the Test environment with dedicated fixtures.
