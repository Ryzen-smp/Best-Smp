RYZEN SMP WEBSITE — QUICK SETUP

FILES
- index.html: website content and page sections
- style.css: colors, layout, responsive design
- script.js: server IP, Discord invite, copy button and live status

1) SET YOUR SERVER IP
Open script.js and replace:
  const SERVER_IP = "play.example.com";
with your real Java server IP/domain.

2) SET YOUR DISCORD INVITE
In script.js, replace the DISCORD_INVITE value with your invite.
Also open index.html and replace every:
  https://discord.gg/REPLACE_ME
with your real Discord invite URL.
(The constant is included as a handy setting; the HTML links are edited directly.)

3) CUSTOMIZE STAFF AND RANKS
Open index.html:
- Find "Owner Name", "Admin Name", "Moderator Name" and replace them.
- Edit the six starter rules to match your actual rules.
- Update rank names, prices, perks, and each "https://example.com" store link.
Do not publish made-up prices or perks.

4) PREVIEW
Double-click index.html to open it in a browser.
For live status, internet access is needed. The status widget uses the public
mcsrvstat.us API and refreshes once per minute. It is intended for Minecraft
Java servers; if your host uses a nonstandard query setup, status may not appear.

5) PUBLISH FOR FREE
You can publish this static website with GitHub Pages:
- Create/sign in to GitHub.
- Create a public repository named ryzen-smp-website.
- Upload index.html, style.css, and script.js.
- Open repository Settings > Pages.
- Under Build and deployment, choose Deploy from a branch.
- Select main and / (root), then Save.
GitHub will show your public website URL after deployment.

IMPORTANT
This is a static front-end website. It does not provide secure staff login,
whitelist submissions, account registration, payment processing, or private
Discord bot integration. Use a trusted store provider for payments and never
put Discord bot tokens, passwords, or other secrets in browser JavaScript.
