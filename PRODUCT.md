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
- The Windows app defaults to **This PC only**. To use a tablet, choose a
  trusted home network adapter in Tablet HUD. Only the HUD needs to be
  reachable from the tablet, not the game's telemetry service.
- The tablet connection uses unencrypted HTTP. Pairing limits access but
  does not encrypt the traffic. Use a private, trusted network only.
  Never forward the port or expose the HUD to the internet.

## Two different credentials

| Credential | Where it belongs |
| --- | --- |
| Game telemetry passphrase | Only in Tablet HUD on the Windows PC |
| Eight-digit pairing code | Only at the local HUD address printed by the running app |

The public download site and support channels never need either credential.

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

Stop Tablet HUD with **Ctrl+C** before changing its saved data. While the
app is installed, use **Command Prompt** to revoke all remembered browsers:

```bat
"%LOCALAPPDATA%\Programs\TabletHUD\Start.cmd" --forget-tablets
```

To remove the saved game passphrase instead:

```bat
"%LOCALAPPDATA%\Programs\TabletHUD\Start.cmd" --forget
```

Start Tablet HUD again for a fresh code. To forget just one browser locally,
clear its site data for the local HUD address.

Remove the program through **Installed apps** in Windows. Both upgrades and
uninstall keep local data. To erase all HUD data, stop the app, delete only
`%LOCALAPPDATA%\StarCitizenHUD` and clear site data for the local HUD address
in each browser.
