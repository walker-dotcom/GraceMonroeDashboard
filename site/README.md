# graceformonroe.com prototype (Phases 0 to 2)

Static site, no build step. Open `index.html` in a browser.

* Pages: Home, Next Steps, Next Gen, Adults, Mission (hub pages share one template). Watch, Plan a Visit, About and Give are stubs until Phase 3.
* All copy and links live in `data/site.js`. Every line is the church's own wording (source noted in comments) or `null`, which shows a "Draft · staff to write" marker. Nothing here is AI-written ministry copy.
* Seasonal next-step slot follows the 2027 calendar (Connect, Invite, Grow, Go, Belong, Give and Stand, Invite). Use the "preview season" picker in the footer or `?season=grow` to review each one.
* Dates, signups and payments are links to Church Center, never hard-coded. Confirm the Church Center URLs in `data/site.js` (`links`).
* Staff or a ministry lead must approve every page before public release.
