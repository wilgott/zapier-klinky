# Zapier publishing tasks — unblock checklist

Your integration is registered (`App245313`, v1.0.0). These **19 publishing tasks** are blockers before App Directory inclusion. Most need you in the Zapier UI; a few are one-click fixes.

**Dashboard:** https://developer.zapier.com/app/245313

---

## A. Quick meta fixes (do these first — ~5 min)

### 1. Description must start with `Klinky is a`

In Platform UI → **Settings / Branding** → Integration description, paste:

> **Klinky is a** smart link platform that splits traffic between destinations with A/B routing, geo routing, variant rebalancing, and click tracking for marketers and automation teams.

Rules Zapier enforces:
- Must start with `Klinky is a` (exact pattern)
- Do **not** mention Zapier or other apps
- No links

### 2. Logo must be RGBA (not RGB)

Upload this file (already converted):

`integrations/zapier-klinky/assets/logo-256.png`  
→ 256×256, **8-bit RGBA PNG**, black + lime `K/`

Finder should have the assets folder open; if not: open that path and upload in Settings → Logo.

### 3. Admin email must match `klinky.io` domain

**“No users match domain”** means at least one **Admin** on the integration team must use an `@klinky.io` email (matching homepage `https://klinky.io`).

1. Create / use a mailbox like `integrations@klinky.io` or `robin@klinky.io`
2. Invite that address as **Admin** on the app: Platform → **Team**
3. Accept invite while logged into Zapier as that `@klinky.io` user

Personal Gmail/etc. as sole admin will keep this red.

---

## B. Connect auth (unblocks “Requires at least one connected account”)

1. In Zapier, create a Zap → add **Klinky** (your private app)
2. Connect account:
   - **Base URL:** `https://klinky-api.fly.dev/api/v1`
   - **API Key:** a real `klinky_sk_...` from Klinky Settings → API Keys
3. Confirm connection succeeds

Also prepare a Klinky account for Zapier’s review team later:
- Email: `integration-testing@zapier.com`
- Non-expiring API key with write access

---

## C. Live Zaps — every action + 3 users (the bulk of the 19)

Zapier requires:

| Requirement | What it means |
|---|---|
| Successful task / Zap per action | Each of the 7 visible actions/searches has ≥1 **successful Zap run** |
| Live Zap per action | Those Zaps stay **ON** |
| ≥3 users with live Zaps | Three **different Zapier accounts** each have ≥1 live Zap using Klinky |

### Efficient way to cover all 7 actions (one Zapier user)

Create **7 Zaps** (or fewer multi-step Zaps that each fire one Klinky step). Simplest: Schedule / Webhooks “Catch Hook” or Manual “Zapier Chrome extension” / “Schedule by Zapier → Every day” as trigger, then Klinky action.

Suggested test data (reuse one link ID across updates):

| # | Zap name | Klinky step | Sample inputs |
|---|---|---|---|
| 1 | Klinky – Create Link | **Create Link** | name `Zapier Test`, destination_url `https://example.com` |
| 2 | Klinky – Find Link | **Find Link** | link_id from #1 |
| 3 | Klinky – List Links | **List Links** | page `1`, per_page `5` |
| 4 | Klinky – Update Link | **Update Link** | link_id from #1, updated_name `Zapier Test Updated` |
| 5 | Klinky – Update Variants | **Update Variants** | link_id + variants JSON (weights sum to 100) |
| 6 | Klinky – Find Clicks | **Find Clicks** | link_id from #1 (ok if empty list) |
| 7 | Klinky – Delete Link | **Delete Link** | use a **throwaway** link (create one extra in #1 style first) |

**Variants JSON example** for #5:

```json
[
  {"label":"control","destination_url":"https://example.com/a","weight":50},
  {"label":"treatment","destination_url":"https://example.com/b","weight":50}
]
```

For each Zap:
1. Test the Klinky step until it shows a **green success**
2. Publish / turn the Zap **ON**
3. Do **not** delete these Zaps (reviewers may inspect history)

### Get to 3 users with live Zaps

You need **three Zapier logins**, each with at least one ON Zap using Klinky:

1. Your main Zapier account (after the 7 Zaps above)
2. A second account (teammate or second email) — invite to the private app via Platform → **Sharing / Invite**, connect Klinky, turn on 1 Zap
3. The `@klinky.io` admin account (from section A.3) — same: connect + 1 live Zap

Private apps are only visible to invited users — invite the other two from the developer platform before they can pick Klinky in the editor.

---

## D. Mapping your 19 blockers → fixes

| Publishing task | Fix |
|---|---|
| Auth – connected account | Section B |
| Meta – Description `Klinky is a` | Section A.1 |
| Meta – Logo RGBA | Section A.2 (file ready) |
| Meta – No users match domain | Section A.3 (`@klinky.io` admin) |
| Meta – 3 users with live Zaps | Section C (3 accounts) |
| Each action/search “Needs a successful task / no live Zap” ×14 | Section C (7 Zaps × success + ON) |

---

## E. After everything is green

1. Re-check Publishing Tasks on the version page
2. `npm run validate` locally (optional sanity check)
3. Submit for review
4. Keep test Zaps ON and the `integration-testing@zapier.com` Klinky key valid

---

## What Auto already did

- [x] App registered + v1.0.0 pushed
- [x] Validation errors fixed (hidden dropdown trigger, samples)
- [x] RGBA 256×256 logo at `assets/logo-256.png`
- [x] Description copy ready to paste (section A.1)

## What only you can do in Zapier UI

- [ ] Paste description + upload RGBA logo
- [ ] Add `@klinky.io` admin
- [ ] Connect Klinky API key
- [ ] Build & turn on 7 Zaps
- [ ] Invite 2 more users + 1 live Zap each
- [ ] Submit for review
