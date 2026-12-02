# 예제 4-1(원본 38쪽): 여섯 모서리 중점 평면. 방법 2(정확한 분수 다각형).
# 단위 정육면체의 중점 세 개로 z = alpha*x + beta*y + gamma 를 분수로 풀고(나머지 세 중점 잔차 0 확인),
# 크기 n에서는 z = alpha*x + beta*y + gamma*n. 칸마다 평면-상자 교집합 다각형으로 분류한다.
# 앱 생성기·모델을 읽지 않는다. 사용: python3 -I calculate-polygons.py <midpoints-design 폴더>
import hashlib, json, math, os, sys
from fractions import Fraction as F

d = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.dirname(os.path.abspath(__file__)))
def sha(p):
    with open(p, 'rb') as f: return hashlib.sha256(f.read()).hexdigest()
obs_file = os.path.join(d, 'source-observation.json')
with open(obs_file, encoding='utf-8') as f: obs = json.load(f)
source_sha = sha(os.path.join(d, '..', obs['source']['image']))
if source_sha != obs['source']['sha256']: raise SystemExit('source image hash')

def det3(m):
    return (m[0][0] * (m[1][1] * m[2][2] - m[1][2] * m[2][1]) - m[0][1] * (m[1][0] * m[2][2] - m[1][2] * m[2][0])
            + m[0][2] * (m[1][0] * m[2][1] - m[1][1] * m[2][0]))
mid = {n: tuple((F(a[k]) + F(b[k])) / 2 for k in range(3)) for n, (a, b) in obs['edgeEndpointsUnit'].items()}
names = obs['sectionCycle']
rows = [[mid[n][0], mid[n][1], F(1)] for n in names[:3]]; zs = [mid[n][2] for n in names[:3]]
D = det3(rows)
if D == 0: raise SystemExit('plane parallel to z axis')
sol = []
for k in range(3):
    m = [r[:] for r in rows]
    for i in range(3): m[i][k] = zs[i]
    sol.append(det3(m) / D)
alpha, beta, gamma = sol
residuals = {n: str(alpha * mid[n][0] + beta * mid[n][1] + gamma - mid[n][2]) for n in names}
if any(v != '0' for v in residuals.values()): raise SystemExit('six midpoints not coplanar')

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
    if len(pts) < 3: return 'boundary-only'
    for k in range(3):
        for bound in (lo[k], hi[k]):
            if all(p[k] == bound for p in pts): return 'boundary-only'
    return 'cut'
def order(pts):
    cx = sum(float(p[0]) for p in pts) / len(pts); cy = sum(float(p[1]) for p in pts) / len(pts)
    return sorted(pts, key=lambda p: math.atan2(float(p[1]) - cy, float(p[0]) - cx))

cases = []
for n in obs['verifySizes']:
    g = lambda p, n=n: alpha * p[0] + beta * p[1] + gamma * n - p[2]
    cells = []
    for x in range(n):
        for y in range(n):
            for z in range(n):
                lo, hi = (F(x), F(y), F(z)), (F(x + 1), F(y + 1), F(z + 1))
                pts = section(lo, hi, g); kind = classify(pts, lo, hi)
                row = {'cell': [x, y, z], 'classification': kind}
                if kind != 'outside': row['polygonXYZExact'] = [[str(v) for v in p] for p in (order(pts) if len(pts) > 2 else pts)]
                cells.append(row)
    pick = lambda kind, y=None: [c['cell'] for c in cells if c['classification'] == kind and (y is None or c['cell'][1] == y)]
    whole = order(section((F(0), F(0), F(0)), (F(n), F(n), F(n)), g))
    cut, touch = pick('cut'), pick('boundary-only')
    cases.append({'n': n, 'enumeratedCellCount': len(cells), 'allCells': cells, 'cutCells': cut, 'boundaryOnlyCells': touch,
                  'cutCount': len(cut), 'boundaryOnlyCount': len(touch), 'wholeSectionExact': [[str(v) for v in p] for p in whole],
                  'wholeSectionVertexCount': len(whole),
                  'layers': [{'j': y, 'cutCells': pick('cut', y), 'boundaryOnlyCells': pick('boundary-only', y)} for y in range(n)]})

out = {'schema': 'midpoint-cut-polygon-results/v1', 'method': 'exact rational plane-box intersection polygon per cell',
       'sourceSha256': source_sha, 'observationSha256': sha(obs_file), 'scriptSha256': sha(os.path.abspath(__file__)),
       'planeFit': {'form': 'z = alpha*x + beta*y + gamma (unit cube; size n uses gamma*n)', 'alpha': str(alpha), 'beta': str(beta), 'gamma': str(gamma), 'residuals': residuals},
       'cases': cases}
with open(os.path.join(d, 'polygon-results.json'), 'w', encoding='utf-8') as f:
    f.write(json.dumps(out, ensure_ascii=False, indent=2) + '\n')
print(json.dumps([{'n': c['n'], 'cut': c['cutCount'], 'touch': c['boundaryOnlyCount'], 'hexagon': c['wholeSectionVertexCount'], 'layers': [len(l['cutCells']) for l in c['layers']]} for c in cases]))
