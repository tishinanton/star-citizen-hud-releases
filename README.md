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
- Upgrades and uninstall keep local data. [See how to revoke tablets or erase data](PRODUCT.md#local-data-and-removal).

## Connect a tablet

Starting with **v0.1.3**, opening **Tablet HUD** from the Windows Start menu
brings up a desktop window instead of a console.

1. In Star Citizen, enable **Game Telemetry** and keep **Local Services Access**
   set to **Local Only**. Enable **Game Telemetry Actions** only for controls.
2. Under **Server access**, change **This PC only** to your trusted home network
   adapter. Enter the game's telemetry passphrase on the PC only, or leave it
   blank to reuse a saved passphrase. Click **Start server**.
3. On the same trusted network, scan the QR code with your tablet or use
   **Copy link** and open the link in the tablet browser. The locally generated
   QR code contains only the local URL. Enter the **separate eight-digit pairing
   code** at that address.

**X** hides the window in the Windows tray and leaves the server running.
Click the tray icon or reopen Tablet HUD to restore it. **Stop server**
disconnects viewers. Choose **Exit** in the window or tray to quit completely
before a manual upgrade, uninstall or maintenance command.

**Before v0.1.3**, follow the console prompts and keep the console open.
Use the displayed local URL and separate code on your tablet. Press **Ctrl+C**
in the console to quit.

## Updating Tablet HUD

**On 0.1.0?** Upgrade manually once. Press **Ctrl+C** in the console, then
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
