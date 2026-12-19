# Hardcourt Online

A browser basketball game for Node 24 with SQLite accounts and a server-run WebSocket duel. Exhibition, King, Contest, local two-player, and Playoffs run in the account-gated browser app. The original standalone HTML file is separate.

## Chromebook and offline play

Open [Hardcourt-Chromebook.html](Hardcourt-Chromebook.html) on GitHub and choose **Download raw file**. Open the downloaded HTML file in Chrome from Files → Downloads. No server, Linux environment, or installation is required for offline play.

Use WASD or click the court to move. Hold Space and release in green. Touchscreen devices also have a virtual joystick. Leave Graphics on Lite for slower devices. Exhibition, King of the Court, 3-Point Contest, local two-player, and Playoffs run locally. Progress uses browser storage when available.

Offline play has no account, online matchmaking, or synced saves. Live WebSocket rooms require the server below.

## Run the account-based server

1. Install Node 24, then run `npm ci` and `npm start` here. On the original Mac, the included launcher can also use the bundled Node executable.
2. Create a player account with a nickname and a unique password of at least 12 characters. Open [Hardcourt](http://127.0.0.1:8787). Use this exact address. Local mode listens on loopback only.
3. Use **Online 1v1** to open a room and give the code to another signed-in player. To test locally, use separate browser profiles and accounts. The room creator starts on the left. First to 21 or the leader after 150 seconds wins.
4. Run `npm test` or `node --test test.cjs` for an isolated two-account integration test.

## Permissions and saves


Online games accept only validated key actions. Both players use fixed ratings of 82, the Lakers and Celtics, and the server's score and clock. Local stats and personal settings use per-account browser storage and are not synced. Browser-only results are not trusted as online scores. Anyone with source files can modify a private copy.

## Internet deployment

Run the Dockerfile on one persistent Node host behind HTTPS with WebSocket upgrades enabled for /live. Set PUBLIC_ORIGIN to the exact https URL without a trailing slash, set PORT if required (default 8787), and mount a persistent, writable volume at /app/data for the node user. Use one replica. Configure the proxy for long-lived WebSockets, forward Origin unchanged and rate-limit signup/login at the edge. Restrict direct access to the internal HTTP port. The application expects TLS termination at the proxy.


Only commit the tracked project files. GitHub Pages cannot run the server. The repo excludes node_modules, data and secrets.
