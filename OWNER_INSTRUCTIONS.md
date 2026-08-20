# Zapier Integration — Owner Handoff Checklist

> One-time setup to publish the Klinky Zapier app. See [REGISTRATION.md](./REGISTRATION.md) for full details on each step.

---

## Prerequisites

- [x] Account at [developer.zapier.com](https://developer.zapier.com)
- [ ] Zapier CLI authenticated (deploy key in `~/.zapierrc`)
- [x] Node 22 installed (required — see `package.json` engines)

---

## Step 0 — Give Auto the deploy key (one-time)

1. Open [Partner Settings → Deploy Keys](https://developer.zapier.com/partner-settings)
2. Create a **Deploy Key**
3. Paste it in chat (or run locally):

```bash
mkdir -p ~ && cat > ~/.zapierrc <<'EOF'
{"deployKey":"PASTE_YOUR_KEY_HERE"}
EOF
```

Then Auto can run register + push for you.
---

## Step 1 — Register and push the app

```bash
cd integrations/zapier-klinky
npm install
zapier-platform login          # authenticates CLI via browser
zapier-platform register "Klinky"
npm run build
zapier-platform push
```

`register` creates the app in the Zapier developer platform.
`push` uploads the built code. Run `push` on every subsequent update.

---

## Step 2 — Set up the test account

Zapier's review team will connect to Klinky using:

- **Email**: `integration-testing@zapier.com`
- **Required**: a valid Klinky account with an active API key (`klinky_sk_...`)

Create this account in your Klinky admin panel and attach an API key before submitting for review.

---

## Step 3 — Build and test live Zaps

Before submitting, build at least **one live Zap per action** (7 minimum) in the Zapier editor using the `integration-testing@zapier.com` account. Each Zap must run successfully end-to-end.

Operations to cover:
1. Create Link
2. Update Link
3. Update Variants
4. Delete Link
5. Find Link
6. List Links
7. Find Clicks

---

## Step 4 — Configure the platform profile

In [developer.zapier.com](https://developer.zapier.com) → your app → **Settings**:

- [ ] Upload logo: 256×256 PNG
- [ ] Homepage URL: `https://klinky.io`
- [ ] API docs URL: `https://docs.klinky.io`

---

## Step 5 — Validate and submit

```bash
npm run validate    # must pass with zero errors
```

Then in the Zapier developer dashboard, click **Submit for Review**. Respond to any feedback within 48 hours.

---

## Step 6 — Beta requirements (post-approval)

- [ ] Publish **10 Zap Templates** via the Zapier template builder
- [ ] Add a landing page at `klinky.io/integrations/zapier`

---

## Quick reference

| Command | Purpose |
|---|---|
| `zapier-platform login` | Authenticate CLI |
| `zapier-platform register "Klinky"` | Create app (first time only) |
| `npm run build && zapier-platform push` | Deploy update |
| `npm run validate` | Pre-submission check |
