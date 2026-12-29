# Built in the Open

Nine builds. Real code. Real mistakes. Real proof.

A capstone learning website for a ticket booking system,
written for students learning, markers assessing, and anyone curious.

## Run
Open index.html in a browser. No build step, no dependencies.

## Verify
powershell -ExecutionPolicy Bypass -File tools\check-links.ps1

Checks every local link in every HTML file.
Reports missing targets and exits non-zero if any are broken.

## Structure
index.html          Home, three audience doors, nine build cards
build-01..09.html   Chapter pages, one per build
concepts.html       Concept index
mistakes.html       Every mistake, linked to its build
final.html          Architecture, proof, honest limits
404.html            Not-found page in the same format
robots.txt          Allow all crawlers
assets/             style.css, main.js, favicon.svg
tools/              check-links.ps1
docs/               Charter and decision records

## Format
Shares its skeleton with the Emmaf education website:
skip link, sticky topbar with labelled main nav, aria-current
on the current section, pinned footer, theme colour,
Open Graph metadata, print styles, reduced-motion respect.
Identity stays its own: teal accent, audience doors with
remembered path, part navigation inside each build.

## Standards
Secure, reliable, fast, robust, documented, eloquent.
See docs/CHARTER.md.
