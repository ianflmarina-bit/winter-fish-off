# Falcon Lake Winter Fish-Off website

Ian owns this repo and the derby. His sibling (GitHub: elementspod) is a collaborator. Each of them works with their own Claude, on their own computer. Neither is a programmer: use plain words, do the Git work for them, and don't ask them to run commands.

## Making a change
1. Get the latest `main` first. The other person may have changed something since.
2. Make the change, check it in a browser at phone and desktop width, and describe it in a sentence.
3. When the person says yes, get it onto `main`, by merging a pull request if you can't push to `main` directly. GitHub Pages publishes from `main`, usually within a few minutes.
4. If the other person changed the same thing, say so and ask. Never force-push or overwrite their work.
5. To undo something, revert the commit.

## How the site is built
Plain HTML, CSS and JavaScript. No build step, nothing to install.
- Each page is its own file: `index.html` (home), `tickets.html`, `prizes.html`, `plan.html`, `rules.html`, `results.html`, `stamant.html`, `sponsors.html`. Google lists them separately, so each has its own title, description and `canonical` address.
- The header, menu and footer are copied into all eight files. Change them in all eight.
- Link between pages without `.html` (`prizes`, or `./` for home). GitHub Pages finds the file. To try the site on a computer, run `npx http-server`, which does the same.
- `news/`, `find-us.html`, `past-winners.html` and the other tiny files forward old Squarespace addresses that Google and other sites still link to. Keep them.
- `404.html`: sends any other unknown address to the nearest page.
- `sitemap.xml` and `robots.txt`: tell Google which pages exist. Add new pages to the sitemap.
- The event details for Google are in a script near the top of `index.html`. If the date, times or place change, change them there too.
- `site.js`: phone menu, search boxes, packing list, videos, email sign-up.
- `style.css`: all styling.
- `img/`: photos. Sponsor logos are in `img/sponsors/`. Shrink new photos to about 2000 px wide or less.
- Every link to a file must be relative (`img/x.jpg`, not `/img/x.jpg`), so the site works at both the github.io address and winterfishoff.ca.

## Where things stand (December 26, 2026)
- This is the **live** site at winterfishoff.ca (Ian said go on December 27, 2026). Anything on `main` is public right away. The domain is still registered at Squarespace, and the old site is kept there as a backup. Don't delete the `CNAME` file: it connects the domain.
- 2027 tickets are sold on Eventbrite (event 2004909535391, in St.Amant's account; tell Ginette there before changing the listing). The Tickets page shows Eventbrite's own checkout, started in `site.js`, so tickets, prices and sale dates are changed in Eventbrite, not here. It only shows tickets while the event is published and on sale. Keep the link to the Eventbrite page under it as a backup.
- The tips under the checkout mention the second-hole offer and the Family 4-Pack. If either changes in Eventbrite, change the tips too.
- Hi.Events (event 13019) is no longer used for sales. Three tickets were sold there in December 2026.
- The email sign-up at the bottom of the home page (`#news`) saves to a private Google Sheet in Ian's Google account, through a Google Form (both named "Winter Fish-Off email sign-ups"). Keep its box unticked, and keep the sender's name, mailing address and unsubscribe line: Canada's anti-spam law asks for them. Never copy sign-ups into this repo.
- The sponsor levels (Platinum, Gold, Silver, Bronze) come from Ian's 2027 sponsorship invitation. Keep the two the same.
- The prize list and top fifty are from 2026. The top 5 prizes appear in both `index.html` and `prizes.html`: change both together, along with the "These are the 2026 prizes" notes. The rules come from the last posted ones, which say 2025 in places.

## Questions for Ian
Don't fill these in by guessing. Remove each one here once he answers.
1. What are the 2027 prizes, and the hidden weight prize? (The grand prize is $20,000 cash again.)
2. Some rules will change for 2027, but Ian hasn't worked them out yet. What are they? If the derby is cancelled, when is the backup draw?
3. Are any shops selling paper tickets this year? The current site says tickets are online only, so the 2026 shop list was left out.
4. Which sponsors are back for 2027? Ian expects most of them; leave the logos for now.
5. Is the hotel code FISH (10% off two nights) good for 2027?
6. What was the 2024 St.Amant total? It is left off the St.Amant page until Ian confirms it. Is there an exact 2025 total? The page says $18,000+. ($140,000+ in all is confirmed.)
7. Check-in is by QR code at the entrance in 2027 (no paper tickets). Will anglers get a wristband or a hole claim tag? Once Ian decides, update the rules that still describe paper tickets: "Claim it with the tag on your ticket", "All your tickets must be visible" and "Wear your ID tag to weigh a fish".

## Only when Ian says so
- Moving winterfishoff.ca, or any other domain.
- Changing prices, prizes, rules or dates.

## Never put in this repo
It is public, and so is its history. No customer or mailing lists, ticket buyer details, passwords, API keys or private business numbers. Deleting a file later does not remove it from the history.
