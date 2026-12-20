# Sahaara · सहारा

Sahaara is a bilingual winter walking companion for older adults. It combines live weather, visibility and regional US AQI estimates with walking-window guidance, a foreground walking zone and optional family sharing. It provides environmental planning guidance. It gives no medical or emergency guidance.

## Team project

Sahaara is a team project for AWS Winter Hacks. Saket leads the backend and AWS infrastructure. Ved leads the frontend, localization, and voice playback. The two tracks share the [API contract](docs/api.md) so each can develop independently. Keep work on feature branches and merge through pull requests to `main`. See [Ved’s integration handoff](PROGRESS.md#ved) for local setup and [Saket’s deployment notes](PROGRESS.md#saket) for AWS status.

## Run the hackathon demo locally

Requires Node 24 and npm. The local API runs without AWS credentials. Internet access is needed for live Open-Meteo forecasts and the 14-day AQI comparison. Restarting the API clears device sessions, preferences, and family state. Restarting both terminals is sufficient to reset the demo server.

```bash
npm ci
npm run dev:api
```

The frontend contract is in [docs/api.md](docs/api.md). The development origin defaults to `http://localhost:5173`. Set `FRONTEND_ORIGIN` and `PORT` when using a different dev origin or API port. The local backend supports adult and family devices and uses in-memory pairing and shared walking sessions.

In a second terminal at the repository root, run `npm run dev:web` and open `http://localhost:5173`. Press Ctrl+C in each terminal to stop its server. Run `npm run check` for lint, type checking, tests, and production builds.

In **Walking zone**, save coordinates and a radius or use **Start simulated walk** to step through a scripted route. A live walk requires browser location permission and HTTPS or localhost. The simulator requires no GPS permission. Private zone settings stay in browser storage. During a shared walk, the local server holds the zone and evaluates incoming fixes in memory. The dashboard provides Hindi and English advisory text. Walking reminders can speak using a matching on-device voice, with visible text available in both languages.

## Try local family sharing and replay

1. Open **Family sharing → Manage sharing** on the adult device and create a code.
2. Open **Family dashboard** in a separate browser profile or private window. Enter that code. On the adult device, approve status sharing and separately choose whether to share departure alerts.
3. Under **Walking zone**, select the approved link and start a live walk. End the walk or choose **Stop sharing** when done. Either participant can revoke the link. Simulated walks and historical replay never send family alerts.
4. Open **Historical weather replay** to step through real Delhi airport observations from December 24, 2025 UTC. This archive has temperature and approximate visibility, with AQI unavailable.

For the optional local Telegram adapter, set `TELEGRAM_BOT_TOKEN` and `TELEGRAM_BOT_USERNAME` in the API process environment, then start `npm run dev:api`. The username excludes the leading `@`. In the family dashboard, choose **Link Telegram**, open the link, and tap **Start** in the private chat. Refresh to see the binding. Use a dedicated test bot without a webhook or another polling client, and test only with a consenting recipient. Keep the bot token out of frontend variables and version control. Both identities and family state reset when the local API restarts.

See [Telegram setup and test instructions](docs/telegram.md) for a consenting live test and the [readiness review](docs/readiness.md) for storage, privacy, and deployment limits. See the [Delhi visibility backtest](docs/backtest.md) for matched airport observations, missed low-visibility hours, and archive limitations.

The repo now includes a DynamoDB-backed Lambda adapter and SAM configuration for future deployment. No AWS resources were changed. To test the persistence adapter against a locally running DynamoDB Local emulator, run `SAHAARA_DYNAMODB_LOCAL=http://127.0.0.1:8000 node --import tsx --test tests/family-dynamo.test.ts`. The test rejects non-loopback endpoints and uses throwaway credentials and a temporary local table.

## Historical Sydney deployment

Base URL: `https://9oxnjqwdt3.execute-api.ap-southeast-2.amazonaws.com/v1`

The December 17 deployment verified API Gateway and Lambda requests, DynamoDB forecast-cache reuse, Hindi Polly synthesis and an MP3 download through a signed private S3 URL. The hourly EventBridge rule was enabled, and its Lambda successfully processed a scheduled-event test invocation. SAM and CloudFormation created the stack and its CloudWatch log groups. The latest persistence and UI release is submitted for local execution. See [the architecture](docs/architecture.md) for verification boundaries.

## How it fits together

- **API Gateway HTTP API** provides public HTTPS, browser CORS and aggregate route throttling. It forwards API v2 requests to Lambda. The forecast route uses a deliberately low sustained rate plus a burst allowance for this small demo.
- **Lambda** runs the TypeScript API bundle on demand. Pure advisory and window rules live in `packages/core` so they run without cloud credentials. Known adverse conditions take precedence over unknown data, and unknown data precludes favourable results.
- **DynamoDB** stores token hashes, minimal preferences and coarse forecast cells. Expiry is enforced in code because DynamoDB TTL deletion is asynchronous. Conditional writes prevent stale preference updates and protect cached data during concurrent refreshes. Weather and air quality have independent timestamps and refresh state. The app rounds locations to 0.1 degree before storage or provider use. No walk traces are collected in this slice.
- **EventBridge** runs an hourly refresh Lambda using the same parser and cache as the API. The scheduled list is capped at ten configured cells. Other valid cells can be requested on demand under the gateway throttle.
- **Polly and S3** synthesize a fixed set of voice templates and cache them as private MP3s. Kajal neural is preferred for Hindi, with Aditi standard available. Clients get signed URLs valid for five minutes. Polly needs a wildcard resource for the synthesis action because that action lacks resource-level scope. Audio objects expire after seven days.
- **SAM** declares the API, functions, schedule, data stores and permissions in one CloudFormation stack. CloudWatch log groups retain operational logs for seven days.

The optimizer searches the next 24 hours for a full future UTC hour boundary and at least two contiguous favourable hours. It checks local clock preferences and conservatively requires full daylight hours. It can skip near-sunrise or near-sunset opportunities. Rule version `v1` treats visibility below 500 m or regional US AQI above 100 as adverse, and requires visibility at least 1,000 m and AQI at most 50 for favourable conditions. These are prototype criteria. The US AQI index differs from India's CPCB index. [AirNow AQI categories](https://www.airnow.gov/aqi/aqi-basics/)

Weather and air-quality numbers are forecasts, with separate timestamps for the forecast hour and retrieval. Regional air quality uses CAMS model data and cannot resolve street-level exposure. The 0.1-degree cache grid is a request deduplication choice. [Open-Meteo Weather API](https://open-meteo.com/en/docs) · [Open-Meteo Air Quality API and CAMS attribution](https://open-meteo.com/en/docs/air-quality-api) · [Open-Meteo usage limits](https://open-meteo.com/en/pricing)

## Release and deployment notes

- [Run the demo locally](docs/demo.md), [read the submission writeup](docs/submission.md), and [test phone GPS over HTTPS](docs/phone-test.md).
- [Read the architecture](docs/architecture.md), [security and readiness review](docs/readiness.md), and [Delhi visibility backtest](docs/backtest.md).
- [Use the Sydney deployment runbook](docs/deploy.md) once AWS project verification and the spending check clear. It includes the exact preparation, change-set review, rollout, and smoke-test commands.

Physical-phone GPS, audible device speech and real Telegram receipt require a phone or a consenting test chat. The scripted simulator, visible bilingual advisory and reminder text, and archived replay are available for the local demonstration.
