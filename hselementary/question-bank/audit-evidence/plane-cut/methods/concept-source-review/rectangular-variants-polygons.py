# 방법 2(정확한 분수 다각형): 개념탐구 4 직육면체(원본 3x2x2와 변형 4x3x3, 5x4x4).
# 세 점으로 y = alpha*x + beta*z + gamma 를 분수로 풀고, 칸마다 평면-상자 교집합 다각형을 만든다.
# 비면 outside, 점·모서리·상자 한 면 안이면 touch-only, 그 밖이면 cut.
# 앱 생성기·모델을 읽지 않는다. 사용: python3 -I rectangular-variants-polygons.py <concept-source-review 폴더>
import hashlib, json, math, os, sys
from fractions import Fraction as F

d = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__)))
def sha(p):
    with open(p, 'rb') as f: return hashlib.sha256(f.read()).hexdigest()
input_file = os.path.join(d, 'rectangular-variants-source-reading.json')
with open(input_file, encoding='utf-8') as f: data = json.load(f)
if sha(os.path.join(d, '..', 'source-pdf-36.png')) != data['sourceReading']['sourceImageSha256']:
    raise SystemExit('source image hash')

def det3(m):
    return (m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]))
def fit_y(points):
    rows = [[F(p[0]), F(p[2]), F(1)] for p in points]; ys = [F(p[1]) for p in points]
    D = det3(rows)
    if D == 0: raise SystemExit('plane parallel to y axis')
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
                t = ga / (ga - gb); p = tuple(a[k] + t * (b[k] - a[k]) for k in range(3)); pts[p] = p
    return list(pts.values())
def classify(pts, lo, hi):
    if not pts: return 'outside'
    if len(pts) < 3: return 'touch-only'
    for k in range(3):
        for bound in (lo[k], hi[k]):
            if all(p[k] == bound for p in pts): return 'touch-only'
    return 'cut'
def order(pts):
    cx = sum(float(p[0]) for p in pts) / len(pts); cz = sum(float(p[2]) for p in pts) / len(pts)
    return sorted(pts, key=lambda p: math.atan2(float(p[2]) - cz, float(p[0]) - cx))

cases = []
for item in data['finiteCases']:
    w, h, dd = item['dimensionsXYZ']; params = {'width': w, 'height': h, 'depth': dd}
    points = {n: [params[v] if isinstance(v, str) else v for v in p] for n, p in data['sourceReading']['pointTemplate'].items()}
    alpha, beta, gamma = fit_y(list(points.values()))
    g = lambda p: alpha * p[0] + beta * p[2] + gamma - p[1]
    cells = []
    for x in range(w):
        for y in range(h):
            for z in range(dd):
                lo, hi = (F(x), F(y), F(z)), (F(x + 1), F(y + 1), F(z + 1))
                pts = section(lo, hi, g); kind = classify(pts, lo, hi)
                row = {'cell': [x, y, z], 'classification': kind}
                if kind != 'outside': row['polygonXYZExact'] = [[str(v) for v in p] for p in (order(pts) if len(pts) > 2 else pts)]
                cells.append(row)
    pick = lambda kind, y=None: [c['cell'] for c in cells if c['classification'] == kind and (y is None or c['cell'][1] == y)]
    layers = []
    for y in range(h):
        foot = order(section((F(0), F(y), F(0)), (F(w), F(y + 1), F(dd)), g))
        layers.append({'j': y, 'cutCells': pick('cut', y), 'touchOnlyCells': pick('touch-only', y),
                       'footprintXZExact': [[str(p[0]), str(p[2])] for p in foot]})
    cut, touch = pick('cut'), pick('touch-only')
    cases.append({'id': item['id'], 'dimensionsXYZ': item['dimensionsXYZ'], 'points': points,
                  'planeFit': {'form': 'y = alpha*x + beta*z + gamma', 'alpha': str(alpha), 'beta': str(beta), 'gamma': str(gamma),
                               'residuals': {n: str(g(tuple(F(v) for v in p))) for n, p in points.items()}},
                  'enumeratedCellCount': len(cells), 'allCells': cells, 'cutCells': cut, 'touchOnlyCells': touch,
                  'cutCount': len(cut), 'touchOnlyCount': len(touch), 'layers': layers})

out = {'schema': 'rectangular-variants-polygon-results/v1', 'method': 'exact rational plane-box intersection polygon per cell',
       'inputSha256': sha(input_file), 'sourceSha256': data['sourceReading']['sourceImageSha256'],
       'scriptSha256': sha(os.path.abspath(__file__)), 'cases': cases}
with open(os.path.join(d, 'rectangular-variants-polygon-results.json'), 'w', encoding='utf-8') as f:
    f.write(json.dumps(out, ensure_ascii=False, indent=2) + '\n')
print(json.dumps([{'id': c['id'], 'cut': c['cutCount'], 'touch': c['touchOnlyCount'], 'layers': [len(l['cutCells']) for l in c['layers']]} for c in cases]))
