# 방법 2(정확한 분수 다각형): 원본 38쪽 개념탐구 4의 2x2x2 예시와 실제 문제(3x2x2).
# 세 점으로 y = alpha*x + beta*z + gamma 를 분수로 풀고, 쌓기나무 칸마다 평면과 상자의 교집합(다각형)을 직접 만든다.
# 교집합이 비면 outside, 점·모서리·면(상자의 한 면 안)뿐이면 touch-only, 그 밖이면 interior-cut.
# 앱 생성기·모델을 읽지 않는다. 사용: python3 -I source-layer-check.py <concept-source-review 폴더>
import hashlib, json, math, os, sys
from fractions import Fraction as F

d = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__)))
def sha(p):
    with open(p, 'rb') as f: return hashlib.sha256(f.read()).hexdigest()
reading_file = os.path.join(d, 'source-reading.json')
with open(reading_file, encoding='utf-8') as f: reading = json.load(f)
if sha(os.path.join(d, '..', reading['source']['image'])) != reading['source']['sha256']:
    raise SystemExit('source image hash differs from the reading')

def det3(m):
    return (m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]))
def fit_y(points):
    # Cramer: [x z 1][alpha beta gamma]^T = y
    rows = [[F(p[0]), F(p[2]), F(1)] for p in points]
    ys = [F(p[1]) for p in points]
    D = det3(rows)
    if D == 0: raise SystemExit('plane is parallel to the y axis; y-fit impossible')
    sol = []
    for k in range(3):
        m = [r[:] for r in rows]
        for i in range(3): m[i][k] = ys[i]
        sol.append(det3(m) / D)
    return sol
def section(lo, hi, g):
    corners = [(x, y, z) for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])]
    pts = {}
    for i in range(8):
        for j in range(i + 1, 8):
            a, b = corners[i], corners[j]
            if sum(1 for k in range(3) if a[k] != b[k]) != 1: continue
            ga, gb = g(a), g(b)
            if ga == 0: pts[a] = a
            if gb == 0: pts[b] = b
            if ga * gb < 0:
                t = ga / (ga - gb)
                p = tuple(a[k] + t * (b[k] - a[k]) for k in range(3)); pts[p] = p
    return list(pts.values())
def classify(pts, lo, hi):
    if not pts: return 'outside'
    if len(pts) < 3: return 'touch-only'
    for k in range(3):
        for bound in (lo[k], hi[k]):
            if all(p[k] == bound for p in pts): return 'touch-only'
    return 'interior-cut'
def order(pts):
    # y 는 (x, z)의 함수이므로 XZ 투영은 일대일; 무게중심 둘레 각도로 경계 순서를 정한다.
    cx = sum(float(p[0]) for p in pts) / len(pts); cz = sum(float(p[2]) for p in pts) / len(pts)
    return sorted(pts, key=lambda p: math.atan2(float(p[2]) - cz, float(p[0]) - cx))
s = lambda v: str(v)

figures = []
for figure in reading['figures']:
    w, h, dd = figure['dimensionsXYZ']
    alpha, beta, gamma = fit_y(list(figure['points'].values()))
    g = lambda p: alpha * p[0] + beta * p[2] + gamma - p[1]
    residuals = {name: s(g(tuple(F(v) for v in p))) for name, p in figure['points'].items()}
    cells = []
    for x in range(w):
        for y in range(h):
            for z in range(dd):
                lo, hi = (F(x), F(y), F(z)), (F(x + 1), F(y + 1), F(z + 1))
                pts = section(lo, hi, g); kind = classify(pts, lo, hi)
                row = {'cell': [x, y, z], 'classification': kind}
                if kind != 'outside': row['polygonXYZExact'] = [[s(v) for v in p] for p in (order(pts) if len(pts) > 2 else pts)]
                cells.append(row)
    pick = lambda kind, y=None: [c['cell'] for c in cells if c['classification'] == kind and (y is None or c['cell'][1] == y)]
    layers = []
    for y in range(h):
        foot = order(section((F(0), F(y), F(0)), (F(w), F(y + 1), F(dd)), g))
        layers.append({'j': y, 'interiorCutCells': pick('interior-cut', y), 'touchOnlyCells': pick('touch-only', y),
                       'section3DExact': [[s(v) for v in p] for p in foot], 'footprintXZExact': [[s(p[0]), s(p[2])] for p in foot]})
    figures.append({'id': figure['id'], 'dimensionsXYZ': figure['dimensionsXYZ'], 'points': figure['points'],
                    'planeFit': {'form': 'y = alpha*x + beta*z + gamma', 'alpha': s(alpha), 'beta': s(beta), 'gamma': s(gamma), 'residuals': residuals},
                    'enumeratedCellCount': len(cells), 'allCells': cells,
                    'interiorCutCells': pick('interior-cut'), 'touchOnlyCells': pick('touch-only'), 'layers': layers})

out = {'schema': 'plane-cut-source-layer-check/v1',
       'method': 'exact rational plane-box intersection polygon per cell; slab section polygons per layer',
       'readingSha256': sha(reading_file), 'sourceSha256': reading['source']['sha256'],
       'scriptSha256': sha(os.path.abspath(__file__)), 'figures': figures}
with open(os.path.join(d, 'layer-results.json'), 'w', encoding='utf-8') as f:
    f.write(json.dumps(out, ensure_ascii=False, indent=2) + '\n')
print(json.dumps([{'id': f['id'], 'cut': len(f['interiorCutCells']), 'touch': len(f['touchOnlyCells'])} for f in figures]))
