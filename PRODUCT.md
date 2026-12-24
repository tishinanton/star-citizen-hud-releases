# Tablet HUD: permissions and local data

<!-- impeccable:product-schema 1 -->

## How it works

Tablet HUD is a free, unofficial companion for Star Citizen 5.0.
The Windows 10/11 x64 app reads game telemetry locally and serves the HUD to a web browser.
The tablet needs no app. Players can see flight instruments, quantum drive
status, salvage tools and weapon groups without enabling controls.

## What to allow

- For readouts, enable **Game Telemetry**. For controls, also enable
  **Game Telemetry Actions**. Keep **Local Services Access** set to
  **Local Only** in the game, even when using a tablet.
- The Windows app defaults to **This PC only**. Starting with v0.1.3, open
  **Tablet HUD** from Windows Start and choose your trusted home network
  adapter under **Server access**. Only the HUD needs to be
  reachable from the tablet, not the game's telemetry service.
- The tablet connection uses unencrypted HTTP. Pairing limits access but
  does not encrypt the traffic. Use a private, trusted network only.
  Never forward the port or expose the HUD to the internet.

## Two different credentials

| Credential | Where it belongs |
| --- | --- |
| Game telemetry passphrase | Only in Tablet HUD on the Windows PC |
| Eight-digit pairing code | Only at the local HUD address shown by the running app |

Starting with v0.1.3, enter the passphrase on the PC or leave the field
blank to reuse a saved passphrase. Click **Start server**. Scan the locally
generated QR code with your tablet or use **Copy link** to open the local
URL in its browser. The QR code contains only the URL, not the pairing
code or passphrase. The public download site and support channels never
need either credential.

## Update checks and downloads

Starting with 0.1.1, Tablet HUD checks GitHub for a newer stable release
when you start the app on your Windows PC. The check happens automatically.
Downloading the update and opening interactive Setup require your confirmation
on the PC. You can skip the update or use the HUD offline.

GitHub sees routine network information such as your IP address during
checks and downloads. Tablet HUD does not send game data, passwords,
passphrases or pairing information to GitHub.

## Local data and removal

Tablet HUD processes game frames in memory. It does not upload telemetry
to the cloud or send analytics. Windows DPAPI protects the saved game
passphrase for your Windows account. Preferences, controller selection
and the action cache are stored locally as JSON.

Each browser has its own pairing cookie. If you choose to remember a browser
for 90 days, the PC stores a hash of its token and the expiry time, not
the original token.

**Quit completely before a manual upgrade, uninstall or maintenance command.**
Starting with v0.1.3, choose **Exit** in the window or Windows tray.
**X** only hides the window and keeps the server running. Click the tray
icon or reopen Tablet HUD to restore the window. **Stop server** disconnects
viewers without quitting the app. Before v0.1.3, press **Ctrl+C** in the
console to quit.

After quitting, use **Command Prompt** while the app is still installed to
revoke all remembered browsers:

```bat
"%LOCALAPPDATA%\Programs\TabletHUD\Start.cmd" --forget-tablets
```

To remove the saved game passphrase instead:

```bat
"%LOCALAPPDATA%\Programs\TabletHUD\Start.cmd" --forget
```

Reopen Tablet HUD and start the server for a fresh code. To forget just one browser locally,
clear its site data for the local HUD address.

Remove the program through **Installed apps** in Windows. Both upgrades and
uninstall keep local data. To erase all HUD data, stop the app, delete only
`%LOCALAPPDATA%\StarCitizenHUD` and clear site data for the local HUD address
in each browser.
