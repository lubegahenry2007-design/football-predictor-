NEUTRAL H — UPLOAD PACKAGE

WHAT IS INCLUDED
- public/index.html: the football statistics dashboard
- server.js: a small secure read-only API proxy
- package.json: app start configuration

IMPORTANT
This package is for football fixtures and historical sports analysis only.
It does not connect to bookmakers, place bets, or predict guaranteed outcomes.

DEPLOYMENT
This is a Node.js web app. Use a host that supports Node.js projects.
Upload/extract the ZIP into a new project, then set:
  Build command: npm install
  Start command: npm start

Add the football-data.org API key as a PRIVATE environment secret:
  Name: FOOTBALL_DATA_TOKEN
  Value: your own API token

Never put the API token in public HTML or share it in chat.
After deployment, open the public app URL in your phone browser.
To use it in an Android WebView app, set the WebView start URL to that hosted URL.

NOTE
A ZIP file is a project bundle, not a live website. It must still be uploaded to a
Node.js host and configured with the private environment secret. Hosting providers
have different upload/deployment procedures and free-plan limits.
