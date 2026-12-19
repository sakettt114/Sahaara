# Reproducible Sahaara demo

## Setup

From the repo root, run `npm ci`, then start `npm run dev:api` and `npm run dev:web` in separate terminals. Open `http://localhost:5173`. For a phone use [the local HTTPS setup](phone-test.md). Use two browser profiles if demonstrating family pairing. Local server state resets on restart.

## Three-minute walkthrough

| Time | Show | What to say |
| --- | --- | --- |
| 0:00–0:40 | Select Delhi, switch to Hindi, open the current advisory and its readings | This is regional forecast guidance. The model can miss local fog. Show the actual source timestamps and current values. |
| 0:40–1:10 | Open the walking-window card | A slot only appears when the absolute criteria qualify. A relative comparison is a separate forecast hour. Conditions may change. |
| 1:10–2:00 | In Walking zone, choose **Start simulated walk** and step through the scripted samples | The early boundary reading does not trigger a departure. Stepping through the sustained crossing shows one reminder. The simulated walk uses the same geofence reducer as live walks. |
| 2:00–2:40 | Open historical weather replay and step through two observations | These are archived Delhi airport reports. Visibility is approximate and AQI is unavailable. The backtest found missed low-visibility hours, so the app avoids a safety verdict. |
| 2:40–3:00 | Show the family consent and dashboard views if paired beforehand | Approval is explicit, live walking decides whether to share, and either side can revoke. Use the local dashboard to show consent working. |

If forecast providers are unavailable, show the error state, then continue with the labelled simulation and archive. The replay is a local, dated sample. Avoid claiming hosted Polly, real Telegram delivery, or physical-device verification unless you have observed that result. The [Telegram guide](telegram.md) has a separate consenting-recipient test.
