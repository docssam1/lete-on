# Geometry diagram contract

## Data model

Each meaningful visual object should have a stable ID and one semantic role.

| Object | Minimum data |
| --- | --- |
| point | `id`, exact or derived coordinates |
| segment or ray | endpoint IDs; ray direction when unbounded |
| angle sector | vertex, start ray, end ray, direction, minor/reflex choice |
| label | owner ID, role, candidate positions, measured bounds |
| relation mark | owner object IDs and relation kind |

The answer and the drawing must be derived from the same model. A separate verifier recalculates the answer from that model.

## Angle placement

1. Normalize the start and end directions.
2. Select the intended clockwise or counterclockwise sector explicitly.
3. Compute the sector bisector.
4. Choose a radius that clears the vertex, arc, ray strokes, and nearby labels.
5. Measure the rendered text box and test it against every forbidden region.
6. If the first position fails, try larger radii and small offsets along the sector normal.
7. Reject the seed when no candidate fits without changing the mathematical figure.

Do not choose the visually smaller sector automatically when the source asks for a reflex angle.

## Collision regions

Use rendered font metrics. Treat these as forbidden unless the schema explicitly declares ownership:

- label box against another label box
- label box against segment, ray, polygon edge, angle arc, right-angle square, equality tick, parallel mark, or point marker
- label box or required mark outside the SVG viewport
- question figure outside its content box or printed page

Keep a small clearance around strokes; merely avoiding pixel intersection is not enough for children reading a printed page.

## Semantic checks

- A given angle label must be inside the sector named by its owner.
- A target symbol must point to exactly one sector.
- Point names must be nearest to their own point and farther from unrelated points.
- Equality and parallel marks must belong to the intended segments and remain distinguishable.
- Right-angle marks must be built from perpendicular directions, not drawn independently.
- A displayed angle must equal the model angle after rounding rules, if any.

## Release evidence

Keep evidence for every changed family:

- source locator and structure summary
- independent answer and uniqueness check
- deterministic collision report
- desktop and 390px problem/solution captures
- A4 problem/solution PDF or rendered pages
- regression result for unchanged figure families affected by the shared renderer

Automated success without rendered inspection is not a complete pass.
