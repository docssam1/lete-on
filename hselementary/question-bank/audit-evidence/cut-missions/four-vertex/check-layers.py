# 예제 4-2 독립 검산 2: 꼭짓점 부호를 쓰지 않고, 각 칸의 모서리 12개와 평면의 교점(Fraction)으로 단면 다각형을 만든다.
# 단면이 넓이를 가지며 칸의 한 면 위에 있지 않으면 "cut", 점·선분·면으로만 닿으면 "touch-only", 없으면 "outside".
# 실행 위치: 증거 폴더 four-vertex-design/ (빌더가 복사·실행). 앱 코드를 읽지 않는다.
import hashlib, json, os
from fractions import Fraction as F

here = os.path.dirname(os.path.abspath(__file__))
sha = lambda p: hashlib.sha256(open(p, "rb").read()).hexdigest()
reading_file = os.path.join(here, "source-reading.json")
reading = json.load(open(reading_file, encoding="utf-8"))
source_file = os.path.normpath(os.path.join(here, reading["source"]["file"]))
assert sha(source_file) == reading["source"]["sha256"], "source image changed since reading"
nx, ny, nz = reading["dimensionsXYZ"]
P = {k: [F(v) for v in p] for k, p in reading["points"].items()}

# 평면: 다·라·가 세 점, 나도 평면 위인지 확인(Fraction 벡터곱)
o, r, g = P["da"], P["ra"], P["ga"]
u = [r[i] - o[i] for i in range(3)]; w = [g[i] - o[i] for i in range(3)]
n = [u[1] * w[2] - u[2] * w[1], u[2] * w[0] - u[0] * w[2], u[0] * w[1] - u[1] * w[0]]
d = sum(n[i] * o[i] for i in range(3))
value = lambda p: sum(n[i] * p[i] for i in range(3)) - d
assert all(value(p) == 0 for p in P.values()), "four source points must be coplanar"

def text(q):
    return str(q.numerator) if q.denominator == 1 else f"{q.numerator}/{q.denominator}"

def section(lo, hi):
    corners = [[F(x), F(y), F(z)] for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])]
    pts = {}
    for i in range(8):
        for j in range(i + 1, 8):
            a, b = corners[i], corners[j]
            if sum(1 for k in range(3) if a[k] != b[k]) != 1:
                continue
            fa, fb = value(a), value(b)
            for p, f in ((a, fa), (b, fb)):
                if f == 0:
                    pts[tuple(p)] = p
            if fa * fb < 0:
                t = fa / (fa - fb)
                p = [a[k] + t * (b[k] - a[k]) for k in range(3)]
                pts[tuple(p)] = p
    return list(pts.values())

def on_one_face(points, lo, hi):
    return any(all(p[k] == bound for p in points) for k in range(3) for bound in (lo[k], hi[k]))

cells = []
for x in range(nx):
    for y in range(ny):
        for z in range(nz):
            lo, hi = [x, y, z], [x + 1, y + 1, z + 1]
            poly = section(lo, hi)
            kind = "outside" if not poly else ("cut" if len(poly) >= 3 and not on_one_face(poly, lo, hi) else "touch-only")
            cells.append({"cell": [x, y, z], "classification": kind,
                          "polygonXYZExact": [[text(v) for v in p] for p in poly],
                          "polygonXZExact": [[text(p[0]), text(p[2])] for p in poly]})

cut = [c["cell"] for c in cells if c["classification"] == "cut"]
touch = [c["cell"] for c in cells if c["classification"] == "touch-only"]
layers = [{"j": j, "layer": j + 1, "cutCells": [c for c in cut if c[1] == j], "touchOnlyCells": [c for c in touch if c[1] == j]} for j in range(ny)]
result = {"method": "Fraction edge-intersection section polygons per unit cube (no corner-sign test)",
          "sourceSha256": sha(source_file), "readingSha256": sha(reading_file), "scriptSha256": sha(os.path.abspath(__file__)),
          "planeUnnormalized": {"normal": [text(v) for v in n], "rhs": text(d)},
          "cutCells": cut, "touchOnlyCells": touch, "cutCount": len(cut), "touchOnlyCount": len(touch), "layers": layers, "allCells": cells}
with open(os.path.join(here, "layer-results.json"), "w", encoding="utf-8") as f:
    f.write(json.dumps(result, ensure_ascii=False, indent=2) + "\n")
print(f"check-layers: cut {len(cut)}, touch {len(touch)}, layers {[len(l['cutCells']) for l in layers]}")
