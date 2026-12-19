# Sahaara architecture

```mermaid
flowchart LR
    W["Adult web app"] -->|"forecast and voice requests"| A["API routes"]
    F["Family web app"] -->|"approved session summaries"| A
    W -->|"explicit shared live walk only"| A
    W --> G["Shared geofence reducer"]
    A --> G
    A --> O["Open-Meteo forecasts"]
    A --> D["Local memory or DynamoDB"]
    A --> T["Telegram adapter"]
    A --> P["Polly and private S3 in hosted mode"]
```

## Request and data boundaries

- The browser asks for GPS after an explicit live start, uses the common geofence reducer, and stops or marks the walk paused when tracking becomes unavailable. The browser keeps private location on-device. A shared walk sends current fixes over HTTPS only after adult approval and a separate per-walk choice. No GPS trail is stored.
- The server checks the device role, link, consent, expiry, and walk ownership. A family device receives status, times, and approved alerts. The shared reducer stores derived values and counters. An exact zone uses a separate expiring item.
- The forecast service rounds its location cell, joins Open-Meteo weather with regional US AQI by UTC hour, and evaluates rule v1. Weather and air-quality freshness are tracked independently. Visibility is a model estimate and can miss local fog. The comparison and replay never initiate notifications.
- The local HTTP server uses memory and can poll a dedicated Telegram test bot. The prepared Lambda adapter uses DynamoDB conditional transactions across workers and consumes Telegram Start updates through an authenticated webhook. Notification claims are committed before contacting Telegram. An ambiguous result stays unconfirmed.
- Hosted dashboard speech uses Polly and a short-lived signed URL for a private S3 audio object. The local dashboard shows the text fallback. Live walk reminders can use an installed on-device voice. Browser availability and phone audio still need device-specific checks.

The existing Sydney stack definition uses API Gateway, Lambda, DynamoDB, S3, Polly and the hourly EventBridge refresh rule. The updated template has been validated offline. AWS project verification, hosted routes, hosted audio, and credentials remain deployment gates. [Readiness review](readiness.md)
