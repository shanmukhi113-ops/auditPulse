# AuditPulse

> **Built specifically for the PM of Larsen & Toubro (L&T), Hyderabad.**

**A mobile-first audit planning and team management tracker built for Quality (QC) teams.**

AuditPulse helps a QC manager run the monthly audit programme across multiple lines of business without opening individual audits. It handles who audits whom, how much each QC carries, when feedback goes out, and what the weekly feedback email should say. It runs entirely in the browser, so it works as a personal tracker on a phone.

## Who it is for

- Quality managers who oversee QC analysts and advocates across more than one line of business
- QC leads who need a consistent feedback cycle and a standard feedback email
- Any contact-centre or support operation that audits a fixed number of interactions per advocate each month

## What it does

**Team setup (Roster tab)**
- Set the number of lines, advocates and QCs. Everything recalculates instantly.
- Edit QC names and shifts, and optionally paste advocate names.
- Advocates are split evenly across the QCs of each line and rotate to a different QC every cycle.
- Shows each QC's advocates, audits per month and audits per working day, with a load bar so imbalances between lines are visible.

**Weekly cycle (Home tab)**
- Configurable feedback day. The cutoff is the day before and the next cycle starts the day after.
- Audits are spread across the month (default: one per advocate in weeks 1 to 3, week 4 as a buffer for re-audits, disputes and catch-ups).
- Progress rings per QC, tier mix, cycle countdown and a "Needs a look" list of load imbalances, QCs behind pace and advocates below the floor.
- One tap to close a cycle: flags low scorers for re-audit and rotates allotments.

**Three levels of data entry (Check-in tab)**
- **Lite:** audits done and average score per QC.
- **Standard:** adds tier counts and error tags. Paste a QC's one-line update to fill the fields.
- **Full:** set an exact score per advocate on the hive view, one hexagon per advocate.
- **Exception:** paint only the advocates who are red or green. Everyone else stays unaudited.

**Feedback protocol (Rules tab)**
- Benchmark and priority thresholds are editable (default 85 and 75).
  - At or above the benchmark: recognition only, no improvement feedback.
  - Between the floor and the benchmark: one or two improvement areas, no escalation.
  - Below the floor: priority 1:1 within the dispute window and a re-audit next cycle.
- Escalation ladder, privacy rule (low scorers are never named in group emails) and dispute window are documented and update as the numbers change.

**Common feedback email (Mail tab)**
- Generates one structured email per QC: snapshot, quartile view (Q1 to Q4), what is going well, why the bottom quartile is losing marks, focus areas for the middle group and next steps.
- Copy it or open it in the mail app.

## Privacy

All data is stored in the browser's local storage on the device. Nothing is sent to a server. Use the Backup box in the Roster tab to save or move your data. The app only uses slot numbers, names, scores and counts, so no customer data should ever be entered.

## Run it

It is a static site with no build step.

1. Clone or download the repository.
2. Open `index.html` in a browser.

**Deploy on GitHub Pages:** Settings, Pages, deploy from the `main` branch and `/ (root)`. Then open the published link on a phone and use "Add to Home Screen".

## Files

| File | Purpose |
|---|---|
| `index.html` | Page structure and hero |
| `style.css` | Styling, light and dark themes |
| `app.js` | Logic, state, allotment, cycle and email generation |

## Tech

Plain HTML, CSS and JavaScript. No frameworks, no dependencies. Fonts load from Google Fonts and fall back to system fonts.

## Status

Built as a personal tool for the PM of Larsen & Toubro, Hyderabad. It is not an official L&T product and is not endorsed by or connected to company systems.
