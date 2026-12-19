---
name: KPPARENA
description: Thai esports recruitment and practice board
colors:
  blue: "#174fdb"
  red: "#df203b"
  ink: "#101d38"
  line: "#dce3ef"
  soft: "#586983"
  paper: "#ffffff"
  canvas: "#f6f8fc"
  tint: "#eaf1ff"
  green: "#116641"
typography:
  brand:
    fontFamily: "Barlow Condensed"
    fontWeight: 800
    fontSize: "32px"
    lineHeight: 1
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Noto Sans Thai, sans-serif"
    fontSize: "15px"
    lineHeight: 1.55
  title:
    fontSize: "19px"
    fontWeight: 700
    lineHeight: 1.4
rounded:
  control: "10px"
  filter: "12px"
  card: "16px"
  status: "18px"
spacing:
  row: "14px"
  stack: "18px"
  grid: "22px"
components:
  primary:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    padding: "10px 19px"
    rounded: "{rounded.control}"
  secondary:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "10px 19px"
    rounded: "{rounded.control}"
  join:
    backgroundColor: "{colors.tint}"
    textColor: "{colors.blue}"
    padding: "7px 13px"
    rounded: "{rounded.control}"
  filter:
    backgroundColor: "{colors.blue}"
    textColor: "{colors.paper}"
    padding: "0 18px"
    rounded: "{rounded.filter}"
  search:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    padding: "0 13px"
    rounded: "{rounded.control}"
  recruiting:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.green}"
    padding: "4px 10px"
    rounded: "{rounded.status}"
---
# Design System: KPPARENA

## Overview
**Creative North Star: "The School Match Board"**

The banner pairs opposing players with bold Thai lettering. Below the artwork, dark names and aligned numbers make each team easy to compare in daylight.

Keep game imagery inside the cover. The crest crosses onto the white roster so the team identity stays visible as the eye moves to vacancies.

**Key Characteristics:**
- Red and blue match photography
- Thai labels and tabular numbers
- White roster cards with overlapping crests

## Colors
Royal blue marks actions. Scarlet draws attention to notifications and the brand. Ink carries names, soft blue-gray carries context, and green signals open recruitment.

**The Selection Rule.** Use solid blue for the selected filter and a blue line for the current route.

## Typography
Use italic Barlow Condensed for the wordmark. Noto Sans Thai carries the interface, with a fluid banner headline (30–46px), section headings (25px), team titles and compact metadata (13px). Leave room for Thai tone marks.

## Layout
Center content at 91% width up to 1160px. The three-column grid drops to two at 980px and one at 620px. At 790px navigation moves to the bottom with a safe-area inset.

## Elevation & Depth
Thin borders separate cards from the pale canvas. Give crests a close shadow (0 3px 12px #1329541c) and floating menus a wider one (0 12px 40px #14224324).

## Shapes
Clip covers to card corners. Keep the banner slightly rounder (20px) and reserve circles for avatars and status dots.

## Components
- Primary buttons darken on hover. White secondary and tinted join buttons share a pale blue hover. Pressed buttons scale to 98% and disabled controls fade to half opacity.
- Game filters scroll horizontally. Search uses a blue border while focused.
- Place recruitment status on white at the cover’s upper right. Overlap the crest by 26px and separate the vacancy row with a fine line.

## Do's and Don'ts
### Do:
- Do pair the green recruitment dot with a written status.
- Do preserve the 3px focus outline on buttons.

### Don't:
- Don't place roster details over game artwork.
- Don't shrink game filters to fit a narrow screen.
