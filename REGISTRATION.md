# Register and publish the Klinky Zapier app

## 1. Platform setup

1. Create account at [developer.zapier.com](https://developer.zapier.com)
2. Install CLI: `npm install -g zapier-platform-cli`
3. Generate **Deploy Key** in Partner Settings
4. Add `ZAPIER_DEPLOY_KEY` to GitHub secrets

## 2. Register the app

```bash
cd integrations/zapier-klinky
npm install
zapier-platform register "Klinky"
zapier-platform push
```

## 3. Test before submission

- Create Klinky account for `integration-testing@zapier.com` with API key
- Connect Klinky in Zapier editor
- Build one live Zap per action (7 minimum)
- Run `npm run validate`

## 4. Submit for review

1. Upload logo (256×256 PNG) in Platform UI
2. Set homepage `https://klinky.io` and API docs URL
3. Submit for Review
4. Respond to feedback within 48 hours

## 5. Beta launch

- Publish 10 Zap Templates
- Add landing page at `klinky.io/integrations/zapier`

## Owner checklist

- [ ] developer.zapier.com account
- [ ] Deploy key configured
- [ ] App registered and pushed
- [ ] Test account for Zapier team
- [ ] Live Zaps for each action
- [ ] Submitted for review
- [ ] 10 Zap templates during beta
