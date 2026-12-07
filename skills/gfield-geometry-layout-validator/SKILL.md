---
name: gfield-geometry-layout-validator
description: Build or review GFIELD 2D geometry diagrams whose angle marks, labels, numbers, points, lines, arcs, or symbols must stay semantically attached and non-overlapping across desktop, mobile, and A4 output. Use for worksheet-style SVG geometry; do not use it alone to approve the mathematical answer or source fidelity.
---

# GFIELD Geometry Layout Validator

Treat a geometry figure as mathematical data with a rendered view, not as hand-positioned SVG decoration.

## Required inputs

- Confirm the exact source item and page with `source-to-memory` before rebuilding a source-based figure.
- Preserve the source's incidences, parallel/perpendicular/equal marks, target sector, viewing direction, and given values.
- If the source or official answer is unresolved, keep the item locked. A visually plausible reconstruction is not evidence.

## Build from one geometry model

Represent points, segments, rays, circles, polygons, angle sectors, marks, and labels in data first. Derive every SVG coordinate from that model.

- Place an angle label from the two bounding rays and their intended sector. Use the sector bisector and a radius, never a guessed `x`/`y` pair.
- Place point and line names along a computed normal. Try ordered candidate positions and score them against the collision map.
- Make parallel, equal-length, right-angle, and angle-arc marks reference their owning geometric objects.
- Keep one coordinate model for desktop, mobile, and print. Change the viewport or scale, not the mathematical relationships.
- Give semantic elements stable attributes such as `data-layout-role`, `data-angle-start`, `data-angle-end`, `data-owner-id`, and `data-label-for` when the local renderer supports them.

Read [geometry-contract.md](references/geometry-contract.md) before changing a renderer or defining a new figure schema.

## Reject instead of explaining around a bad picture

A rendered item fails when any required profile has:

- text touching or crossing a line, arc, mark, point, or another label
- an angle value or target symbol outside its intended sector
- a point or line name that can be read as belonging to another object
- a clipped label, mark, or figure
- a meaningful mark hidden by a watermark, answer, or neighboring element
- a diagram that permits a different answer from the same visible information
- a different geometric structure that merely carries the source item's label

Do not solve overlap by shrinking all text. Recompute the label candidate, enlarge the diagram's clear area, or reject that generated seed.

## Verification loop

1. Verify the source structure and answer independently.
2. Generate the figure from the geometry model.
3. Run deterministic semantic and collision checks.
4. Render desktop, 390px mobile, and A4 problem and solution views.
5. Inspect the rendered target sector, given labels, marks, reading order, and clipping.
6. Route failures back to the renderer or generator and rerun affected regression checks.

Use `gfield-single-answer-visibility` for answer uniqueness and visible evidence. Use `iterate-until-verified` to control the repair loop. UI polish outside the figure belongs to `gfield-design-system`.

The helper [audit-svg-layout.js](scripts/audit-svg-layout.js) can find label-label, label-stroke, clipping, and undersized-text failures on a rendered URL. It is a release gate, not proof that the label belongs to the correct angle; semantic ownership still needs model metadata and source review.
