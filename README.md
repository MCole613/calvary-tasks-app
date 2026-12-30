# Calvary Staff Tasks: installable app

These few files make Calvary Staff Tasks installable on phones and computers, with its own icon and push
notifications. The app itself still runs in Apps Script; this page shows it full screen and owns notifications.

| File | What it is |
|---|---|
| `index.html` | The page people install. Shows the app, asks for notification permission, tips iPhone users to add it to the Home Screen |
| `config.js` | The app's `/exec` link and the Firebase settings. Nothing here is secret |
| `firebase-messaging-sw.js` | Receives notifications while the app is closed |
| `manifest.webmanifest`, `icons/` | The name, colors and icons phones use when it's installed |

## Setting it up

1. In `config.js`, set `appUrl` to the web app link (Apps Script › Deploy › Manage deployments), ending in `/exec`.
2. Host this folder at an https address you control, such as `tasks.calvaryirwin.com`, at the top level of that
   address. GitHub Pages works, or any web host.
3. Nothing to set in Firebase beyond what config.js has: sending uses the Apps Script deployer's own
   Google sign-in, so that person must be an owner of the Firebase project.
4. Deploy a new version of the Apps Script app, open it once from the editor and approve the new
   "Firebase Cloud Messaging" permission (or run `setup()` once).
5. Send staff the address. On iPhone: Safari › Share › Add to Home Screen, then open it from the Home Screen.
   Then My settings › Notifications on this device › Turn on notifications.

iPhone and iPad need iOS 16.4 or newer and the app on the Home Screen. Android, Mac and Windows work in Chrome,
Edge or Safari, installed or not.

These files are kept in sync from the `web/` folder of the private calvary-tasks repository; change them there.
