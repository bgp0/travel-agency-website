# Wander Atlas — Travel Agency Website

A travel-agency website with region-filterable trip cards and a live holiday cost estimator — plain HTML, CSS and vanilla JavaScript, zero dependencies.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat&logo=html5&logoColor=white) ![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat&logo=css3&logoColor=white) ![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat&logo=javascript&logoColor=black) [![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-2ea44f?style=flat)](https://bgp0.github.io/travel-agency-website/) ![No dependencies](https://img.shields.io/badge/dependencies-none-blue?style=flat)

![Wander Atlas homepage screenshot](screenshot.png)

## Live demo

**https://bgp0.github.io/travel-agency-website/**

## Overview

Wander Atlas is a fictional travel agency selling guided journeys without the spreadsheets. Six featured trips can be filtered by region (Asia, Europe, Americas, Africa), and a cost estimator lets visitors price a holiday by destination, trip length, number of travellers and travel style, updating the total instantly as controls change. Value cards (local guides, protected bookings, lower impact, honest advice) and a validated enquiry form complete the page.

## Features

- **Featured journeys** — 6 trips rendered from a JavaScript catalogue with destination, duration, highlights and from-price
- **Region filter** — All / Asia / Europe / Americas / Africa buttons re-render the trip grid instantly with active-state styling
- **Holiday cost estimator** — destination select, days slider, travellers stepper/input and travel-style radio options (e.g. backpacker/comfort/luxury multipliers) combine into a live total estimate
- **Hero** — CSS-drawn mountain scene, dashed flight route and a next-departure ticket card
- **Why-us cards** and a **contact form** with validation and personalised confirmation
- **Fully responsive** — layouts adapt below a 900px breakpoint with a hamburger menu
- **Zero external dependencies** — no frameworks, CDNs, web fonts or stock photos; every visual is hand-written CSS gradients/shapes or inline SVG, so the page works completely offline
- **Accessible touches** — semantic landmarks, labelled form fields, visible focus states and ARIA attributes on interactive controls

## Tech stack

| Layer | Technology |
| --- | --- |
| Markup | HTML5 (semantic, single page) |
| Styling | CSS3 — custom properties (design tokens), Grid, Flexbox, gradients, media queries |
| Behaviour | Vanilla JavaScript (ES5/ES6, no libraries) |
| Hosting | GitHub Pages (static, `main` branch) |

## How it was built

- **Catalogue rendering** — trips are a JavaScript array (name, region, days, price, blurb); `renderTrips(filter)` builds cards via template strings for the selected region
- **Estimator model** — `updateEstimate()` multiplies destination base rate × days × travellers × style factor and formats the result with `toLocaleString`; every control listens on `input`/`change` for instant feedback
- **Sky-and-sand palette** — deep teal, coral and gold tokens; scenery is layered CSS gradients and shapes

Design tokens (colours, radius, shadows) live as CSS custom properties in `:root` at the top of `css/style.css`, so the whole theme can be re-skinned by editing a handful of variables. Layout is built with CSS Grid for card collections and Flexbox for navigation and rows, collapsing at the breakpoints listed above. All JavaScript is wrapped in an IIFE / module scope in `js/main.js`, queries the DOM once, and attaches event listeners — there is no build step, bundler or transpiler.

## Project structure

```
travel-agency-website/
├── index.html        # Page markup, sections and inline SVG/CSS artwork
├── css/
│   └── style.css     # Design tokens, layout, components, responsive breakpoints
├── js/
│   └── main.js       # Trip filtering/rendering, cost estimator, contact form
├── screenshot.png    # Homepage screenshot (1400×900)
└── README.md         # This file
```

## Getting started

No installation or build step is required.

```bash
git clone https://github.com/bgp0/travel-agency-website.git
cd travel-agency-website

# Option 1: open the file directly
open index.html        # macOS
xdg-open index.html    # Linux

# Option 2: serve it locally (recommended)
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Usage

1. Filter featured journeys by region to narrow down destinations.
2. In the estimator, choose a destination, slide the days, set travellers and travel style — the total updates as you go.
3. Send an enquiry via the contact form for a tailored quote.

## Roadmap

- [ ] Itinerary builder with day-by-day planner
- [ ] Real availability and online booking with deposits
- [ ] Price alerts and saved trips
- [ ] Traveller reviews with photos per journey

## License

Released under the [MIT License](https://opensource.org/licenses/MIT) — free to use, copy and adapt with attribution.

## Disclaimer

Wander Atlas is a **fictional brand** created for portfolio/demo purposes. All names, prices, statistics and contact details are invented, and forms on the page run entirely in the browser — no data is sent to or stored on any server.
