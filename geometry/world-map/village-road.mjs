function project(point, a, b, ratio) {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.max(0, Math.min(1,
    ((point.x - a.x) * dx * ratio ** 2 + (point.y - a.y) * dy) / (dx ** 2 * ratio ** 2 + dy ** 2)));
  return { x: a.x + t * dx, y: a.y + t * dy };
}

export function createVillageRoad(roads, ratio) {
  const distance = (a, b) => Math.hypot((a.x - b.x) * ratio, a.y - b.y);
  const junctions = new Map();
  const segments = [];
  const junction = ([x, y]) => {
    const key = `${x},${y}`;
    if (!junctions.has(key)) junctions.set(key, { x, y, edges: [] });
    return junctions.get(key);
  };
  for (const road of roads) {
    const nodes = road.map(junction);
    nodes.slice(1).forEach((b, index) => {
      const a = nodes[index];
      const length = distance(a, b);
      if (!length) return;
      a.edges.push({ node: b, length });
      b.edges.push({ node: a, length });
      segments.push({ a, b });
    });
  }

  const locate = (point) => {
    let best = null;
    for (const segment of segments) {
      const snapped = project(point, segment.a, segment.b, ratio);
      const offset = distance(point, snapped);
      if (!best || offset < best.offset) best = { point: snapped, segment, offset };
    }
    return best;
  };

  function route(from, to) {
    const start = locate(from);
    const end = locate(to);
    if (start.segment === end.segment) return [from, end.point];

    const costs = new Map();
    const previous = new Map();
    const pending = new Set(junctions.values());
    for (const node of [start.segment.a, start.segment.b]) {
      costs.set(node, distance(start.point, node));
    }
    while (pending.size) {
      let current;
      for (const node of pending) {
        if (costs.has(node) && (!current || costs.get(node) < costs.get(current))) current = node;
      }
      if (!current) break;
      pending.delete(current);
      for (const { node, length } of current.edges) {
        const next = costs.get(current) + length;
        if (!costs.has(node) || next < costs.get(node)) {
          costs.set(node, next);
          previous.set(node, current);
        }
      }
    }

    const [a, b] = [end.segment.a, end.segment.b];
    const total = (node) => (costs.get(node) ?? Infinity) + distance(node, end.point);
    let last = total(a) < total(b) ? a : b;
    if (!costs.has(last)) return [from];
    const path = [end.point];
    for (; last; last = previous.get(last)) path.push(last);
    return [from, ...path.reverse()];
  }

  return { route, distance };
}
