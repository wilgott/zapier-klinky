# Klinky Zapier Integration

Zapier app for Klinky smart link automation — actions-only V1 matching the n8n contract.

## Setup

```bash
npm install
npm run validate
zapier-platform push
```

Deploy uses `zapier-platform push` (not npm publish).

## Credentials

| Field | Value |
| --- | --- |
| Base URL | `https://klinky-api.fly.dev/api/v1` |
| API Key | `klinky_sk_...` |

## Actions & searches

| Zapier | Operation |
| --- | --- |
| Create Link | POST /public/links |
| Update Link | PUT /public/links/{id} |
| Update Variants | PUT /public/links/{id}/variants |
| Delete Link | DELETE /public/links/{id} |
| Find Link | GET /public/links/{id} |
| List Links | GET /public/links |
| Find Clicks | GET /public/links/{id}/clicks |

## Triggers

Deferred for V1 — Klinky has no outbound webhook subscription API yet.

## Links

- [REGISTRATION.md](./REGISTRATION.md)
- [docs.klinky.io](https://docs.klinky.io/)
