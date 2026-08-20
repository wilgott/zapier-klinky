# Zapier Copilot prompts — build all Klinky test Zaps

Use these in **Zapier Copilot** (prompt box on Home or in the Zap editor).  
Prefer **Ask as you build** so you can confirm each step.

**Before you start**
1. Open [developer.zapier.com/app/245313](https://developer.zapier.com/app/245313) → make sure version 1.0.0 is usable
2. In Zapier, connect **Klinky** once (any Zap → Klinky → Connect):
   - Base URL: `https://klinky-api.fly.dev/api/v1`
   - API Key: your `klinky_sk_...` secret key
3. Private app name in the editor: **Klinky** (not a public directory app)

---

## Master prompt (paste on Zapier Home Copilot)

Use this first. Copilot may outline multiple Zaps — if it only builds one, use the per-Zap prompts below.

```text
I am publishing a private Zapier integration called Klinky (developer app App245313).
I need live Zaps with successful test runs for App Directory publishing.

Goal: create SEVEN separate Zaps, each using exactly one Klinky step, each tested successfully, each turned ON and left ON. Do not delete them.

App: Klinky (my private / invite-only integration — use the connected Klinky account).
Trigger for every Zap: Schedule by Zapier — Every Day (or Manual / "Zapier Chrome extension" if simpler). I only need one successful run per Zap.

Create these Zaps with these exact names and Klinky actions:

1) "Klinky QA – Create Link"
   Action: Klinky → Create Link
   Fields:
   - Name: Zapier QA Create
   - Routing Type: A/B Test (ab_test)
   - Single Destination URL: https://example.com/zapier-qa
   - Single Variant Label: main

2) "Klinky QA – Find Link"
   Action: Klinky → Find Link
   Fields:
   - Link ID: use the id returned from Zap 1 (ask me to paste it if you cannot see it)

3) "Klinky QA – List Links"
   Action: Klinky → List Links
   Fields:
   - Page: 1
   - Per Page: 5

4) "Klinky QA – Update Link"
   Action: Klinky → Update Link
   Fields:
   - Link ID: same as Zap 1
   - Updated Name: Zapier QA Updated

5) "Klinky QA – Update Variants"
   Action: Klinky → Update Variants
   Fields:
   - Link ID: same as Zap 1
   - Variants JSON (exact string):
[{"label":"control","destination_url":"https://example.com/a","weight":50},{"label":"treatment","destination_url":"https://example.com/b","weight":50}]

6) "Klinky QA – Find Clicks"
   Action: Klinky → Find Clicks
   Fields:
   - Link ID: same as Zap 1
   - Page: 1
   - Per Page: 10
   (Empty click list is OK as long as the step succeeds)

7) "Klinky QA – Delete Link"
   Action: Klinky → Delete Link
   Fields:
   - Link ID: first CREATE a second throwaway link named "Zapier QA Delete Me" via Create Link, then delete THAT id (do not delete the Zap 1 link until other Zaps have run)

For each Zap:
- Select my already-connected Klinky account
- Fill the fields above
- Run a successful test on the Klinky step
- Publish / turn the Zap ON
- Tell me when each Zap has a green successful run

If Klinky does not appear, remind me to open the private app invite and reconnect.
Do not use public URL shorteners or other apps named Klinky — only my private Klinky integration.
```

---

## Per-Zap prompts (most reliable — one Zap at a time)

Open **Create Zap** → Copilot → **Ask as you build** → paste one prompt → test → turn ON → repeat.

### Zap 1 — Create Link

```text
Build a Zap named "Klinky QA – Create Link".

Trigger: Schedule by Zapier — Every Day.

Action: my private app Klinky → Create Link (not any other app).
Use my connected Klinky account.

Set these fields:
- Name: Zapier QA Create
- Routing Type: ab_test
- Single Destination URL: https://example.com/zapier-qa
- Single Variant Label: main

Then test the Klinky step until it succeeds and show me the returned link id.
After success, turn the Zap ON and leave it on.
```

**After it runs:** copy the returned `id` (UUID). You need it for Zaps 2–6.

### Zap 2 — Find Link

```text
Build a Zap named "Klinky QA – Find Link".

Trigger: Schedule by Zapier — Every Day.

Action: private app Klinky → Find Link.
Use my connected Klinky account.

Link ID: PASTE_LINK_ID_FROM_ZAP_1

Test until success, then turn the Zap ON.
```

### Zap 3 — List Links

```text
Build a Zap named "Klinky QA – List Links".

Trigger: Schedule by Zapier — Every Day.

Action: private app Klinky → List Links.
Use my connected Klinky account.

Page: 1
Per Page: 5

Test until success, then turn the Zap ON.
```

### Zap 4 — Update Link

```text
Build a Zap named "Klinky QA – Update Link".

Trigger: Schedule by Zapier — Every Day.

Action: private app Klinky → Update Link.
Use my connected Klinky account.

Link ID: PASTE_LINK_ID_FROM_ZAP_1
Updated Name: Zapier QA Updated

Test until success, then turn the Zap ON.
```

### Zap 5 — Update Variants

```text
Build a Zap named "Klinky QA – Update Variants".

Trigger: Schedule by Zapier — Every Day.

Action: private app Klinky → Update Variants.
Use my connected Klinky account.

Link ID: PASTE_LINK_ID_FROM_ZAP_1
Variants JSON (paste exactly as one field value):
[{"label":"control","destination_url":"https://example.com/a","weight":50},{"label":"treatment","destination_url":"https://example.com/b","weight":50}]

Test until success, then turn the Zap ON.
```

### Zap 6 — Find Clicks

```text
Build a Zap named "Klinky QA – Find Clicks".

Trigger: Schedule by Zapier — Every Day.

Action: private app Klinky → Find Clicks.
Use my connected Klinky account.

Link ID: PASTE_LINK_ID_FROM_ZAP_1
Page: 1
Per Page: 10

Empty results are fine if the step returns success. Test, then turn the Zap ON.
```

### Zap 7 — Delete Link

```text
Build a Zap named "Klinky QA – Delete Link" with two Klinky actions.

Trigger: Schedule by Zapier — Every Day.

Step 1 — Klinky → Create Link:
- Name: Zapier QA Delete Me
- Single Destination URL: https://example.com/delete-me
- Single Variant Label: main

Step 2 — Klinky → Delete Link:
- Link ID: map from Step 1 output id

Use my connected Klinky account for both steps.
Test both steps until success, then turn the Zap ON.
Do not delete my other QA link (Zapier QA Create).
```

---

## Follow-up prompts (use inside an existing Zap)

**If Copilot picked the wrong app**
```text
Wrong app. Use my private integration named exactly "Klinky" (developer App245313), not a public directory app. Switch this step to that Klinky connection.
```

**If auth is missing**
```text
Help me connect Klinky with custom auth:
Base URL https://klinky-api.fly.dev/api/v1
API Key is my klinky_sk secret from Klinky settings.
Then retry the test.
```

**Force a successful run + publish**
```text
Run a test on the Klinky step now. If it fails, explain the error and fix the fields. When the test is green, publish the Zap and turn it ON. Do not delete this Zap.
```

**After all 7 exist**
```text
List my Zaps whose names start with "Klinky QA". Confirm each is ON and has at least one successful run in Zap History.
```

---

## Still required outside Copilot (publishing meta)

Copilot cannot fix these — do in Platform UI:

1. Description starts with: `Klinky is a smart link platform that...` (see PUBLISHING_TASKS.md)
2. Upload RGBA logo: `assets/logo-256.png`
3. Add Admin with `@klinky.io` email
4. Invite **2 more Zapier users**; each needs ≥1 live Klinky Zap (reuse a short Copilot prompt below)

### Mini prompt for user #2 and #3

```text
Build one Zap named "Klinky QA – List Links (user2)".
Trigger: Schedule by Zapier — Every Day.
Action: private app Klinky → List Links, page 1, per page 5.
Connect my Klinky account, test until success, turn ON, leave ON.
```

---

## Tips

- Copilot is better **one Zap at a time** than all seven in one shot
- Always choose **Ask as you build** for private apps
- Replace `PASTE_LINK_ID_FROM_ZAP_1` with the real UUID before Zaps 2–6
- Keep all `Klinky QA – *` Zaps ON until Zapier review finishes
