# Tablet HUD

Tablet HUD is a free, unofficial Windows companion for Star Citizen 5.0.
View live flight instruments and use optional ship controls in a tablet browser.

**[Download and setup guide](https://tishinanton.github.io/star-citizen-hud-releases/)** ·
[GitHub Releases](https://github.com/tishinanton/star-citizen-hud-releases/releases) ·
[Local data and removal](PRODUCT.md#local-data-and-removal)

## Before you install

- Windows 10/11 x64, per-user installation. Node.js is included. The optional
  vJoy driver is installed separately.
- The stable release provides `TabletHUD-Setup-x64.exe` and
  `TabletHUD-Setup-x64.exe.sha256`. If either is missing, wait for the
  complete stable release. The installer is unsigned. [Verify the checksum](https://tishinanton.github.io/star-citizen-hud-releases/#verify)
  and don't bypass Windows warnings. A matching checksum does not verify
  the publisher.
- The app starts in **This PC only** mode. Tablet access uses unencrypted
  HTTP. Select a trusted private home network only. Never forward ports.
- Keep Star Citizen's **Local Services Access** set to **Local Only**.
  Enter the game telemetry passphrase only on the PC. Use the separate
  eight-digit code only at the local HUD address printed by the app.
- Upgrades and uninstall keep local data. [See how to revoke tablets or erase data](PRODUCT.md#local-data-and-removal).

## Updating Tablet HUD

**On 0.1.0?** Upgrade manually once. Close Tablet HUD, then
[download and install](https://tishinanton.github.io/star-citizen-hud-releases/#download)
version 0.1.1 or later. Your settings and tablet pairings carry over.

Starting with **0.1.1**, Tablet HUD checks GitHub for a newer stable release
at startup on your Windows PC. You can skip the update or run offline.
There are no mid-session prompts.

Tablet HUD asks for your approval on the PC before it downloads the installer
and opens Setup. Follow the prompts to finish. The app checks the file's
integrity, not the publisher's identity. The installer is still unsigned.

GitHub sees routine network information such as your IP address during
checks and downloads. Tablet HUD does not send game data, passwords,
passphrases or pairing information to GitHub.

## Support and privacy

Use [GitHub Issues](https://github.com/tishinanton/star-citizen-hud-releases/issues)
for support, bugs and general, non-sensitive questions about privacy or data
handling. **Issues are public.** Never post personal information, logs,
telemetry, cookies, pairing codes, passphrases or other credentials.

For **security vulnerabilities only**, use
[GitHub's private vulnerability report form](https://github.com/tishinanton/star-citizen-hud-releases/security/advisories/new).
See the [security policy](SECURITY.md).

Tablet HUD is an independent, unofficial project. It is not endorsed or
supported by RSI or Cloud Imperium Games.
