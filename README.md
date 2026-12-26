# Game help pages

A privacy policy and a support page for each game, for the App Store's two required links. Plain static files: no scripts, cookies or outside requests.

- `config.json`: names, contact email, web address, and which games are public. **To rename a game, change its `name` here and rebuild.** Addresses use neutral words (`arcade`, `village`), so links survive a rename.
- `content.mjs`: the words. Keep them in step with what each game stores or sends.
- `assets/<game>.png`: the icons, copied from each game.

## Before App Store submission
- [ ] Replace the dummy `support@example.com` in `config.json` with a real inbox. `--release` refuses to build until then.

## Go live
1. Fill in `contactEmail`, `baseUrl` and `host` in `config.json`. Set `publish` to `false` for a game that isn't ready.
2. `node build.mjs --release` (stops if anything is missing). It prints the links to paste.
3. Commit and push. GitHub Pages serves `docs/` on `main` (Settings > Pages > Deploy from a branch > `main`, `/docs`).
4. App Store Connect: Support URL is on the version page, Privacy Policy URL is under App Privacy.

## App Privacy answers
- Both apps have a Contact support box that emails the developer. Apple only makes this optional to declare if the form also shows the person's name, and ours doesn't. So declare **Email Address** and **Customer Support**, used for App Functionality, linked to the person, not used for tracking.
- Source: https://developer.apple.com/support/app-privacy-on-the-app-store

## Not covered
The web versions of the games, and Mafia's online rooms. If those rooms go live in the app, update its policy first.
