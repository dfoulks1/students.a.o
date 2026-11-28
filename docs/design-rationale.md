# Students site: why it is the way it is

**Status:** draft for review. AI-drafted (Claude Code, claude-sonnet-5-5), unreviewed until Drew reads it. Companion to the site in this repo. Nothing here is ruled.

## What this is

A front door for ASFU (working name) aimed at university students. It informs. Its one job is to send people to the Discord and to the projects. Chapter governance lives on one inner page, not on the main scroll.

## The two points I most want reviewers to see

1. **Leadership turnover is the design, not a problem.** Students graduate, so seats and chairs turn over every year. I frame that as giving everyone the chance to lead. The aim is graduates who can lead the foundation (the board's long view) and manage work (a PMC's effort). Annual one-year terms, rotating chairs, written roles anyone can fill and "many hats" in small chapters all serve this.
2. **PMCs are how a chapter runs its efforts.** Outreach, events and education each run as a chapter PMC, a board committee with a rotating chair, a written proposal and decisions by lazy consensus, recorded in public. The page says it directly: this is how you should manage your outreach and events work. It is also how Apache projects run, so the practice transfers.

## What I hope to achieve

* Students find a project and a set of people, and make a first contribution.
* The realistic outcome is committer on one project. Not ASF Membership, not credit, not a credential the foundation doesn't grant.
* Recruit mentors, who are the real bottleneck (campuses are not).
* Teach how the foundation works by letting chapters run its real forms (board, PMC, minutes, reports).
* Launch without a university MOU, in a week, not a quarter.

No numeric targets yet. The first cohort sets the baseline (see `overview.md`).

## Choices and why

| Choice | Why |
|---|---|
| Info only, leads to Discord | The launch plan's shape: site informs, Discord is the community, chapters are governance. |
| `students.apache.org` | Official content lives on `*.apache.org`. Third-party domains can't use "Apache" (`domain_name_branding`). |
| Static site, Hugo | Don't build custom. Single binary, no gems, and the logo wall and chapters are data files. Infra hasn't confirmed the build path. |
| Project logos up front | Projects are the corpus, and where I want students to land. Each logo links to the project's own site and claims nothing about hosting. |
| ASF palette and new logo | Taken from apache.org's own CSS and the press kit. |
| System fonts, no third-party requests, no analytics | Visitors' IPs go nowhere else. The dark-mode choice stays in the visitor's browser. |
| Motion with a job | Logo scroll shows breadth and pauses on hover. Reveals guide reading order. All of it stops under `prefers-reduced-motion`. |
| Six principles, in my words | The ideology is mine, set beside a link to the Apache Way. |
| Three "doors" (proof, people, commons) | Different students arrive for different reasons. No outside organization is named, so nothing implies an affiliation. |
| "Build something real" | Employment is the incentive, said plainly. No credit, grades or dues are promised. |
| "ASF-affiliated student chapter at [University]" | Never partnership language. Brand sign-off on the wording is reported as given. |
| Public meetings, board-only speaking | ADR-002. The board may invite a guest (an *amicus*) to give context. Mentioned in passing, not featured. |
| Leadership framed as "everyone gets a turn" | See point 1 above. ADR-001 sets one-year terms and annual chair rotation. |
| Chapters page marked "Proposed" | It mirrors ADR-001 to ADR-003, which are not yet ratified. It teaches by emulation and gives the heartbeat a named owner (the ALC heartbeat stalled for lack of one). |

## Left open on purpose

Program name. Program details (who, when, where, time). The mentor ask. The Discord invite. All images. Pilot campus names (interest is my account, not yet confirmed). The chapter-independence notice (liability wording needs review).

**For reviewers:** I lean toward projects appearing on the logo wall unless they opt out. The design doc says *hosting* is opt-in. The wall doesn't claim hosting, but I'd like your view on opt-in versus opt-out.

## What I checked and what I didn't

Checked: all external links return 200. Colour contrast computed for the ASF palette. Rendered in headless Chrome, light and dark, at desktop width. Logos fetched from `logos-ec2-va.apache.org`.

Not checked: phone width, screen readers, Infra's build path, Discord's terms, recording law for public meetings, trademark review of the scrolling logos, and my statements about how the Board and PMCs operate (written from the KB and general knowledge, not verified against policy).

## Review requested

* **Brand Management and Marketing:** logo use (including the scroll), wording, palette.
* **Infra:** `students.apache.org`, Hugo, Discord hosting.
* **ComDev PMC:** the chapters page, once the ADRs are ratified.
* **Legal:** the chapter-independence notice.

## Generative tooling disclosure

Drafted with Claude Code (claude-sonnet-5-5). Tools: Hugo (Apache-2.0), headless Chrome, `curl`. Palette and logos come from apache.org and the ASF logo site. No third-party code was reproduced, but similarity with training data can't be verified. Policy: https://www.apache.org/legal/generative-tooling.html. Human review of public-facing text is mine to do before anything ships.
