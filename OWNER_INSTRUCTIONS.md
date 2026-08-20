# Zapier Integration — Owner Handoff Checklist

> One-time setup to publish the Klinky Zapier app.

---

## Status

- [x] Account at [developer.zapier.com](https://developer.zapier.com)
- [x] Deploy key configured locally (`~/.zapierrc`)
- [x] App registered: **Klinky** (`App245313`)
- [x] Version **1.0.0** pushed
- [ ] Platform profile (logo + URLs)
- [ ] Test account for Zapier review team
- [ ] Live Zaps for each action
- [ ] Submit for review

**Platform UI:** https://developer.zapier.com/app/245313

---

## Step 1 — Configure the platform profile

In [developer.zapier.com/app/245313](https://developer.zapier.com/app/245313) → **Settings**:

- [ ] Upload logo: 256×256 PNG
- [ ] Homepage URL: `https://klinky.io`
- [ ] API docs URL: `https://docs.klinky.io`

---

## Step 2 — Set up the test account

Zapier's review team will connect to Klinky using:

- **Email**: `integration-testing@zapier.com`
- **Required**: a valid Klinky account with an active API key (`klinky_sk_...`)

Create this account in Klinky and attach an API key before submitting for review.

---

## Step 3 — Build and test live Zaps

Build at least **one live Zap per action** (7 minimum) in the Zapier editor. Each Zap must run successfully end-to-end.

Operations to cover:
1. Create Link
2. Update Link
3. Update Variants
4. Delete Link
5. Find Link
6. List Links
7. Find Clicks

---

## Step 4 — Submit for review

```bash
cd integrations/zapier-klinky
npm run validate    # must pass with zero errors
```

Then in the Zapier developer dashboard, click **Submit for Review**. Respond to any feedback within 48 hours.

---

## Step 5 — Beta requirements (post-approval)

- [ ] Publish **10 Zap Templates** via the Zapier template builder
- [x] Landing page at `klinky.io/integrations/zapier`

---

## Security note

If you pasted a deploy key in chat, rotate it afterward at [Partner Settings → Deploy Keys](https://developer.zapier.com/partner-settings).

---

## Quick reference

| Command | Purpose |
|---|---|
| `npm run build && npx zapier-platform push` | Deploy update |
| `npm run validate` | Pre-submission check |
| `npx zapier-platform versions` | List uploaded versions |
