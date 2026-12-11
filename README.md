# Embroidery Hoop Layout

Lay out a repeatable motif grid inside a round embroidery hoop and check its stitch clearance.

![Running demo](docs/demo.webp)

[Open the browser app](https://surfingcoder.com/apps/embroidery-hoop-layout/)

## Run locally

Run the following command in this repository and open [localhost:8000](http://localhost:8000).

    python -m http.server 8000

Measure the inside hoop diameter and allow a margin for the needle and fabric. The dashed circle shows the resulting stitch area. Shift the grid horizontally or vertically to leave room for a seam or align with an existing motif. The layout reports clearance from the furthest corner and the smallest whole-millimeter hoop diameter that fits the arrangement.

## Verify

Run the following command with Node.js 22 or newer.

    node --test
