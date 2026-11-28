#!/usr/bin/env python3
# 6-2 3단원 "겉면을 칠한 쌓기나무" 감사 5개의 증거 빌더 (Mac/Windows 공통, 저장소 밖에만 씀)
#   대상 감사: source-6-2-painted-{example2,exploration,example3,mission5,mission6}-models-audit.js
#   출력: $HSE_EVIDENCE_ROOT/painted/{example2,exploration,example3,mission5,mission6}/
# 독립 계산: 앱 생성기·모델·렌더러(source-6-2-*.js 등)를 읽지 않는다. 이 파일 안에서
#   (1) 원본 PDF 쪽을 pdftoppm으로 300dpi 렌더해 문항 그림을 자르고,
#   (2) 사람이 그림에서 읽은 높이표(SOURCE_READING)로 정육면체 칸을 직접 만들어 선 그림을 다시 그린 뒤
#       원본 그림의 검은 선과 맞춰 카메라(아핀 투영)를 직접 맞추고, 한 기둥 ±1 바꾼 모든 높이표보다 원본에 더 잘 맞는지 확인하고,
#   (3) 칸마다 6방향 이웃을 보며 칠해진 면을 직접 센다(문제 글의 칠하기 조건 그대로).
# 필요한 것: python3, numpy, scipy, Pillow, pdftoppm(poppler).
import hashlib, itertools, json, os, shutil, subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage, optimize

PDF_SHA256 = "69035c63ad62ded1308e490d7073c7ce01f7d9887cfe338f3d88aac10b9a6fae"  # 6-2 심화 (정답수정).pdf 채점본
# 원본: Drive '생각하는 황소 교재/6-2 심화 (정답수정).pdf' — 경로는 HSE_PAINTED_SOURCE_PDF·HSE_SOURCE_PDF·HSE_SOURCE_PDF_6_2로 준다.
DEFAULT_PDF = os.environ.get("HSE_SOURCE_PDF_6_2", "")
DPI = 300

# ---------------------------------------------------------------------------------------------
# 사람이 원본 그림을 보고 한 번 읽어 적은 값 (계산 결과가 아님). 좌표는 300dpi 렌더 쪽 그림의 픽셀.
#   높이표 좌표계: [깊이][x], 깊이 0 = 그림의 앞줄(보는 사람 쪽), x 0 = 왼쪽. (Mission 5만 아래 설명대로 뒤→앞)
#   camera0: 그림 위 몇 꼭짓점을 눈으로 읽어 잡은 처음 카메라(열: x, 깊이, 위, 상수). 최종 값은 선 맞추기로 다시 구한다.
# ---------------------------------------------------------------------------------------------
SOURCE_READING = {
    # PDF 34쪽(인쇄 36쪽) 예제 3-2: 3×3×3 정육면체(왼쪽 그림)에서 몇 개를 뺀 오른쪽 그림.
    # 앞줄: 왼쪽 기둥 3층, 가운데 1층, 오른쪽 없음 / 가운데 줄: 3,2,2 / 뒷줄: 3,3,3 (보이는 면만 읽음, 숨은 칸은 아래에서 따로 따짐)
    "example2": {"page": 34, "printedPage": 36, "label": "예제 3-2",
        "beforeBox": [770, 2100, 1100, 2420], "afterBox": [1180, 2100, 1680, 2420], "afterMaskLeftPx": 170,  # 오른쪽 그림 왼쪽의 화살표 가림
        "before": [[3,3,3],[3,3,3],[3,3,3]], "after": [[3,1,0],[3,2,2],[3,3,3]], "side": 3,
        "beforeCamera0": [[61,31,0,25],[0,-27,-60,298]], "afterCamera0": [[61,31.3,0,196],[0,-27,-60,296]],
        "text": "큰 정육면체를 만든 뒤 밑면을 포함한 모든 겉면에 칠하고 몇 개를 빼냄 → 두 면이 칠해진 나무 수"},
    # PDF 34쪽(인쇄 36쪽) 개념탐구 3: 오른쪽 그림. 오른쪽 상자 테두리 선(크롭 x≥455)은 가린다.
    "exploration": {"page": 34, "printedPage": 36, "label": "개념탐구 3", "box": [1760, 360, 2240, 800], "maskRightPx": 455,
        "heights": [[4,3,0,0],[4,3,2,1],[4,3,2,2],[4,4,4,4]], "camera0": [[66.5,33.5,0,18],[0,-30,-66.25,405]],
        "text": "쌓은 뒤 바닥면을 포함한 모든 겉면에 칠함 → 칠해진 면 수(0~5)별 개수"},
    # PDF 34쪽(인쇄 36쪽) 예제 3-3: ㄴ자 기둥. 그림에서 센 칸 수(사람이 셈):
    #   앞면 가로 6칸·세로 7칸, 윗면 뒤 모서리 가로 8칸, 뒤쪽 덩어리 오른쪽 옆면 4칸(앞쪽 덩어리 오른쪽 옆면 3칸, 홈 앞면 2칸).
    "example3": {"page": 34, "printedPage": 36, "label": "예제 3-3", "box": [1700, 2580, 2260, 3200], "totalFromText": 350,
        "observed": {"frontLeftWidth": 6, "frontHeight": 7, "backWidth": 8, "rightBackDepth": 4},
        "camera0": [[39.7,26.4,0,20],[0,-27.4,-39.4,518]],
        "text": "350개; 보이지 않는 뒤쪽·왼쪽 면 파란색, 보이는 5개 면 빨간색, 바닥은 칠하지 않음 → (1) 빨간 면이 2개인 나무 (2) 한 면이라도 칠해진 나무"},
    # PDF 35쪽(인쇄 37쪽) Mission 5: 회색 음영 그림(윗면 흰색, 왼쪽 면 밝은 회색, 앞쪽 면 어두운 회색).
    #   좌표계: x = 어두운 면이 나란히 이어지는 방향(그림의 오른쪽 위로), 줄 r = 밝은 면이 이어지는 방향(그림의 오른쪽 아래, 0 = 뒤 → 3 = 앞).
    "mission5": {"page": 35, "printedPage": 37, "label": "Mission 5", "box": [1520, 1770, 2050, 2160], "totalFromText": 35, "twoFaceAreaFromText": 576,
        "heights": [[1,2,2,2,2,3],[1,1,1,2,3,3],[0,1,1,2,2,2],[0,0,1,1,1,1]], "camera0": [[50,44,0,16],[-12,21,-42,282]], "lineThreshold": 70,
        "text": "35개, 밑면을 제외한 모든 겉면에 칠한 뒤 흩음; 두 면만 칠해진 나무의 칠해진 넓이 합 576cm² → 부피와 겉넓이"},
    # PDF 35쪽(인쇄 37쪽) Mission 6: 모든 기둥 높이가 같은 입체. 위에서 본 바닥 모양(사람이 읽음, 앞줄 → 뒷줄):
    "mission6": {"page": 35, "printedPage": 37, "label": "Mission 6", "box": [1540, 2720, 2040, 3260], "totalFromText": 140,
        "footprint": [[1,1,1,0,1,1],[1,1,1,1,1,1],[0,0,1,1,1,0],[0,0,1,1,1,1],[1,1,1,0,1,1],[1,1,1,0,1,1]], "layersCounted": 5,
        "camera0": [[48,26.5,0,22],[5,-27,-47,450]], "lineThreshold": 70,
        "text": "140개, 밑면을 포함한 겉면에 칠한 뒤 흩음 → 한 면만 칠해진 나무 수, 칠해지지 않은 나무 수"},
}
# 검수할 변형(앱이 정한 변형 목록을 그대로 받아 각각 독립 계산만 함 — 수학 결과 아님)
MISSION6_VARIANT_HEIGHTS = [5, 4, 6]

# ---------------------------------------------------------------------------------------------
DIRS = [(1,0,0),(-1,0,0),(0,1,0),(0,-1,0),(0,0,1),(0,0,-1)]   # 좌표 [x, 깊이(또는 줄), 위]
PAD = 120

def sha256(path):
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""): h.update(chunk)
    return h.hexdigest()

def write_json(path, value):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f: json.dump(value, f, ensure_ascii=False, indent=1)

def cells_from_heights(H):
    return [(x, d, u) for d, row in enumerate(H) for x, h in enumerate(row) for u in range(h)]

def face_quad(c, n):
    k = [i for i in range(3) if n[i] != 0][0]; ax = [i for i in range(3) if i != k]
    base = list(c)
    if n[k] > 0: base[k] += 1
    out = []
    for a, b in [(0,0),(1,0),(1,1),(0,1)]:
        p = list(base); p[ax[0]] += a; p[ax[1]] += b; out.append(p)
    return out

def toward(M):
    t = np.cross(M[0,:3], M[1,:3])
    return -t if t[2] < 0 else t      # 윗면(+위)이 보이는 쪽

def render(cells, M, size, pad=0):
    """선 그림 다시 그리기: 면마다 번호를 칠한 버퍼(먼 칸부터 칠함). 반환: 번호 버퍼(0=배경), 번호→(칸, 방향)."""
    occ = set(cells); t = toward(M)
    W, Hh = size[0] + 2*pad, size[1] + 2*pad
    img = Image.new("I", (W, Hh), 0); dr = ImageDraw.Draw(img)
    order = sorted(range(len(cells)), key=lambda i: float(np.dot(np.array(cells[i]) + 0.5, t)))
    for i in order:
        c = cells[i]
        for k, n in enumerate(DIRS):
            if np.dot(n, t) <= 0 or (c[0]+n[0], c[1]+n[1], c[2]+n[2]) in occ: continue
            q = [tuple(M @ np.array(p + [1.0]) + pad) for p in face_quad(c, n)]
            dr.polygon(q, fill=i*6 + k + 1)
    return np.array(img)

def edges(ids):
    e = np.zeros(ids.shape, bool)
    e[:, :-1] |= ids[:, :-1] != ids[:, 1:]
    e[:-1, :] |= ids[:-1, :] != ids[1:, :]
    return e

def visible_cells(ids, cells):
    v = np.unique(ids[ids > 0]); return {cells[(int(i) - 1) // 6] for i in v}

def visible_faces(ids, cells):
    v = np.unique(ids[ids > 0]); return {(cells[(int(i) - 1) // 6], DIRS[(int(i) - 1) % 6]) for i in v}

class LineFit:
    """원본 그림의 검은 선과 다시 그린 선 그림 비교: 정밀도 = 그린 선→검은 점 평균 거리(px), 재현율 = 검은 점 중 그린 선 2px 안 비율."""
    def __init__(self, gray, thr):
        self.dark = gray < thr
        self.dist = ndimage.distance_transform_edt(~self.dark)
        self.size = (gray.shape[1], gray.shape[0])
    def score(self, cells, M):
        ids = render(cells, M, self.size)
        E = edges(ids)
        if E.sum() < 10: return 99.0, 99.0, 0.0
        prec = float(np.minimum(self.dist[E], 6).mean())
        D = self.dark & ndimage.binary_dilation(ids > 0, iterations=3)
        rec = float((D & ndimage.binary_dilation(E, iterations=2)).sum() / max(D.sum(), 1))
        return prec + 6 * (1 - rec), prec, rec

def fit_camera(fitter, cells, M0):
    f = lambda p: fitter.score(cells, p.reshape(2, 4))[0]
    best = np.array(M0, float).ravel()
    for it in range(3):
        step = np.array([1.5, 1.5, 1.5, 3] * 2) / (it + 1)
        sim = np.array([best] + [best + np.eye(8)[i] * step[i] for i in range(8)])
        best = optimize.minimize(f, best, method="Nelder-Mead", options={"initial_simplex": sim, "xatol": 0.05, "fatol": 1e-4, "maxiter": 1500}).x
    M = best.reshape(2, 4)
    return M, fitter.score(cells, M)

def column_perturbations(H, maxh):
    """둘레 한 칸까지 넓힌 격자에서 기둥 하나를 ±1 바꾼 모든 높이표(바닥부터 빈틈없이 쌓인 기둥)."""
    D, X = len(H), len(H[0]); out = []
    for d in range(-1, D + 1):
        for x in range(-1, X + 1):
            h = H[d][x] if 0 <= d < D and 0 <= x < X else 0
            for nh in (h - 1, h + 1):
                if nh < 0 or nh > maxh: continue
                cells = [c for c in cells_from_heights(H) if not (c[0] == x and c[1] == d)] + [(x, d, u) for u in range(nh)]
                out.append(((x, d, nh), cells))
    return out

def geometry_check(fitter, H, M, maxh, count_from_text=None):
    """읽은 높이표 R과 한 기둥 ±1 바꾼 높이표 A의 선 그림 비교. 1px 흔들림은 같은 선으로 보고,
    R에만 있는 선·A에만 있는 선의 각 픽셀이 원본 검은 선 위(2px 안)면 +1, 아니면 -1로 센다.
    margin = (R에만 있는 선 점수) - (A에만 있는 선 점수) > 0 이면 원본 그림이 R을 더 지지한다.
    두 선 그림 차이가 5px 미만이거나 margin ≤ 0(선 굵기 안의 차이 등)이면 그림만으로 가를 수 없는 대안으로 따로 적고,
    글에 개수가 있으면(±1 바꾸면 개수가 달라짐) 그것으로 배제되는지 적는다."""
    E_R = edges(render(cells_from_heights(H), M, fitter.size)); on = fitter.dist <= 2; near_R = ndimage.binary_dilation(E_R)
    worst, n, hidden_alt = None, 0, []
    for key, cells in column_perturbations(H, maxh):
        if not cells: continue
        E_A = edges(render(cells, M, fitter.size)); n += 1
        r_only, a_only = E_R & ~ndimage.binary_dilation(E_A), E_A & ~near_R
        if r_only.sum() + a_only.sum() < 5: hidden_alt.append(list(key)); continue
        margin = int(on[r_only].sum() - (~on[r_only]).sum() - (on[a_only].sum() - (~on[a_only]).sum()))
        if margin <= 0: hidden_alt.append(list(key) + [margin]); continue
        if worst is None or margin < worst[0]: worst = (margin, key)
    base = len(cells_from_heights(H))
    return {"readingScore": round(fitter.score(cells_from_heights(H), M)[0], 4), "singleColumnAlternativesTested": n,
            "pictureIndistinguishableAlternatives": hidden_alt,
            "indistinguishableRuledOutByTextCount": None if count_from_text is None else bool(base == count_from_text),  # ±1 바꾸면 개수가 글의 개수와 달라짐
            "smallestEdgeMarginPx": worst[0], "closestAlternative": {"x": worst[1][0], "depth": worst[1][1], "height": worst[1][2]},
            "readingBeatsAllDistinguishableAlternatives": bool(worst[0] > 0)}

def exposed(cells):
    occ = set(cells)
    return {c: [n for n in DIRS if (c[0]+n[0], c[1]+n[1], c[2]+n[2]) not in occ] for c in cells}

def histogram(counts):
    h = [0] * 7
    for k in counts: h[k] += 1
    return h

def camera_json(M, fit):
    return {"pixelUnits": f"{DPI}dpi crop pixels", "columns": ["x", "depth", "up", "offset"], "u": [round(float(v), 6) for v in M[0]], "v": [round(float(v), 6) for v in M[1]],
            "meanLineDistancePx": round(fit[1], 4), "darkPixelRecall": round(fit[2], 4)}

# ---------------------------------------------------------------------------------------------
def prepare(out):
    pdf = os.environ.get("HSE_PAINTED_SOURCE_PDF") or os.environ.get("HSE_SOURCE_PDF") or DEFAULT_PDF
    if not os.path.isfile(pdf): sys.exit(f"원본 PDF가 없습니다: {pdf} (HSE_PAINTED_SOURCE_PDF로 지정)")
    if sha256(pdf) != PDF_SHA256: sys.exit("원본 PDF sha256이 기대값과 다릅니다")
    pdftoppm = os.environ.get("HSE_PDFTOPPM") or shutil.which("pdftoppm")
    if not pdftoppm: sys.exit("pdftoppm이 없습니다 (HSE_PDFTOPPM으로 지정)")
    pages = {}
    os.makedirs(os.path.join(out, "_pages"), exist_ok=True)
    for page in (34, 35):
        prefix = os.path.join(out, "_pages", f"pdf-{page}")
        subprocess.run([pdftoppm, "-png", "-r", str(DPI), "-f", str(page), "-l", str(page), "-singlefile", pdf, prefix], check=True)
        pages[page] = Image.open(prefix + ".png").convert("L")
    return pdf, pages

def crop(pages, item, box, dest):
    im = pages[item["page"]].crop(tuple(box))
    os.makedirs(os.path.dirname(dest), exist_ok=True); im.save(dest)
    return np.array(im), sha256(dest)

# ------------------------------------------------------------------ 예제 3-2
def build_example2(out, pages):
    item = SOURCE_READING["example2"]; root = os.path.join(out, "example2"); side = item["side"]
    checks = []
    def check(name, ok, detail=None): checks.append({"id": len(checks) + 1, "name": name, "pass": bool(ok), **({"detail": detail} if detail is not None else {})})
    check("source PDF sha256", True, PDF_SHA256)
    gb, before_sha = crop(pages, item, item["beforeBox"], os.path.join(root, "source", "example2-before.png"))
    ga, after_sha = crop(pages, item, item["afterBox"], os.path.join(root, "source", "example2-after.png"))
    ga = ga.copy(); ga[:, :item["afterMaskLeftPx"]] = 255
    check("before crop has a drawing", (gb < 90).sum() > 1000)
    check("after crop has a drawing", (ga < 90).sum() > 1000)
    fb = LineFit(gb, 90); Mb, sb = fit_camera(fb, cells_from_heights(item["before"]), item["beforeCamera0"])
    check("before camera fit: mean line distance < 0.5px", sb[1] < 0.5, sb[1]); check("before camera fit: recall > 0.95", sb[2] > 0.95, sb[2])
    fa = LineFit(ga, 90); after_cells = cells_from_heights(item["after"]); Ma, sa = fit_camera(fa, after_cells, item["afterCamera0"])
    check("after camera fit: mean line distance < 0.5px", sa[1] < 0.5, sa[1]); check("after camera fit: recall > 0.95", sa[2] > 0.95, sa[2])
    nb, na = Mb[:, :3] / -Mb[1, 2], Ma[:, :3] / -Ma[1, 2]
    check("before and after figures use the same projection (normalized axes within 0.03)", float(np.abs(nb - na).max()) < 0.03, round(float(np.abs(nb - na).max()), 4))
    gq_after = geometry_check(fa, item["after"], Ma, side); gq_before = geometry_check(fb, item["before"], Mb, side)
    check("after reading beats every single-column ±1 change", gq_after["readingBeatsAllDistinguishableAlternatives"], gq_after)
    check("before reading (full 3x3x3) beats every single-column ±1 change", gq_before["readingBeatsAllDistinguishableAlternatives"], gq_before)
    universe = [(x, d, u) for d in range(side) for x in range(side) for u in range(side)]
    check("after reading lies inside the original cube", set(after_cells) <= set(universe))
    size = fa.size; target_ids = render(after_cells, Ma, size, PAD); target = edges(target_ids)
    vis = visible_cells(target_ids, after_cells); hidden = sorted(set(after_cells) - vis)
    check("hidden cells have no visible pixel", all(c not in vis for c in hidden), len(hidden))
    check("removing each hidden cell alone keeps the drawing", all(np.array_equal(edges(render([c for c in after_cells if c != h], Ma, size, PAD)), target) for h in hidden))
    check("removing each visible cell alone changes the drawing", all(not np.array_equal(edges(render([c for c in after_cells if c != v], Ma, size, PAD)), target) for v in vis))
    unknown = [c for c in universe if c not in vis]
    candidates, tried = [], 0
    for mask in range(1 << len(unknown)):
        tried += 1
        cells = sorted(vis) + [unknown[i] for i in range(len(unknown)) if mask >> i & 1]
        if np.array_equal(edges(render(cells, Ma, size, PAD)), target): candidates.append(sorted(cells, key=lambda c: (c[1], c[0], c[2])))
    check("enumerated every subset of the not-visible cells", tried == 1 << len(unknown), {"unknownCells": len(unknown), "subsets": tried})
    check("candidate family = all subsets of the hidden cells", len(candidates) == 1 << len(hidden) and all(set(c) - set(vis) <= set(hidden) for c in candidates))
    check("every candidate keeps every visible cell", all(vis <= set(c) for c in candidates))
    check("no candidate uses an empty cell of the reading", all(set(c) <= set(after_cells) for c in candidates))
    def paint(cells):  # 칠한 뒤 빼냄: 원래 큰 정육면체의 겉면에 있던 면만 칠해짐, 새로 드러난 면은 칠하지 않음
        by_coord = [sum(int(v == 0) + int(v == side - 1) for v in c) for c in cells]
        by_face = [sum(1 for n in DIRS if not all(0 <= c[i] + n[i] < side for i in range(3))) for c in cells]
        return histogram(by_face), by_coord == by_face
    rows, agree = [], True
    for cells in candidates:
        h, ok = paint(cells); agree &= ok
        rows.append({"remaining": [list(c) for c in cells], "cubeCount": len(cells), "histogram": h, "answer": h[2]})
    check("face-by-face and coordinate counting agree for every candidate", agree)
    check("histograms sum to the cube count", all(sum(r["histogram"]) == r["cubeCount"] for r in rows))
    values = sorted({r["answer"] for r in rows})
    check("C1 (picture only): geometry not unique", len(candidates) > 1, len(candidates))
    check("C1 (picture only): answer not unique", len(values) > 1, values)
    grounded = [r for r in rows if all(((x, d, u - 1) in set(map(tuple, r["remaining"]))) for x, d, u in map(tuple, r["remaining"]) if u > 0)]
    check("C2 (grounded columns): exactly one candidate", len(grounded) == 1, len(grounded))
    check("C2 answer is one of the picture-only answers", len(grounded) == 1 and grounded[0]["answer"] in values)
    check("C2 candidate equals the reading", len(grounded) == 1 and set(map(tuple, grounded[0]["remaining"])) == set(after_cells))
    check("original cube has side^3 cubes", len(universe) == side ** 3)
    check("C2 removed count = 27 - remaining", len(grounded) == 1 and side ** 3 - grounded[0]["cubeCount"] == len(set(universe) - set(after_cells)))
    new_faces = sum(len([n for n in ns if all(0 <= c[i] + n[i] < side for i in range(3))]) for c, ns in exposed(after_cells).items())
    check("removal exposes new unpainted faces (no repaint)", new_faces > 0, new_faces)
    check("before crop sha256 re-read", sha256(os.path.join(root, "source", "example2-before.png")) == before_sha)
    check("after crop sha256 re-read", sha256(os.path.join(root, "source", "example2-after.png")) == after_sha)
    failed = [c for c in checks if not c["pass"]]
    c2 = grounded[0] if len(grounded) == 1 else None
    model = {"sourceItem": "6-2-u3-e3-example-2", "label": item["label"], "pdfPage": item["page"], "printedPage": item["printedPage"], "pdfSha256": PDF_SHA256,
             "source": {"path": "source/example2-after.png", "sha256": after_sha, "beforePath": "source/example2-before.png", "beforeSha256": before_sha, "renderDpi": DPI, "cropBoxPx": item["afterBox"]},
             "coordinateFrame": "[x, depth, up]; depth 0 = front row; heights[depth][x]",
             "before": {"heights": item["before"]}, "after": {"solidColumnCandidate": {"heights": item["after"], "note": "사람이 읽은 높이표(바닥부터 빈틈없이 쌓았다고 볼 때)"}},
             "camera": {"before": camera_json(Mb, sb), "after": camera_json(Ma, sa)}}
    result = {"checkCount": len(checks), "failedChecks": len(failed), "checks": checks,
              "releaseStatus": "locked", "releaseReason": "원본 그림만으로는 숨은 칸이 정해지지 않아 답이 하나로 정해지지 않음",
              "candidateSpace": {"universe": "3x3x3 original cube", "visibleCells": len(vis), "hiddenCells": [list(c) for c in hidden], "unknownCellsEnumerated": len(unknown),
                                 "equivalence": "same line drawing (edge map) under the fitted camera", "candidateCount": len(candidates), "allCandidates": rows},
              "answers": {"question": "두 면이 칠해진 쌓기나무 수", "sourceViewPossibleValues": values},
              "clarificationAudit": {"conditions": [
                  {"id": "C1", "text": "원본 그림만", "candidateCount": len(candidates), "uniqueGeometry": len(candidates) == 1, "answerValues": values},
                  {"id": "C2", "text": "남은 쌓기나무는 각 칸에 바닥부터 빈틈없이 쌓여 있다", "candidateCount": len(grounded), "uniqueGeometry": len(grounded) == 1,
                   "answerValues": sorted({r["answer"] for r in grounded}), "histogram": c2["histogram"] if c2 else None}]}}
    write_json(os.path.join(root, "independent", "model.json"), model)
    write_json(os.path.join(root, "independent", "result.json"), result)
    return {"checks": f"{len(checks) - len(failed)}/{len(checks)}", "candidates": len(candidates), "values": values, "C2": result["clarificationAudit"]["conditions"][1]["answerValues"]}

# ------------------------------------------------------------------ 개념탐구 3
def build_exploration(out, pages):
    item = SOURCE_READING["exploration"]; root = os.path.join(out, "exploration"); H = item["heights"]
    g, crop_sha = crop(pages, item, item["box"], os.path.join(root, "source", "exploration.png"))
    g = g.copy(); g[:, item["maskRightPx"]:] = 255
    model = {"sourceItem": "6-2-u3-e3-exploration", "label": item["label"], "pdfPage": item["page"], "printedPage": item["printedPage"], "pdfSha256": PDF_SHA256,
             "source": {"path": "source/exploration.png", "sha256": crop_sha, "renderDpi": DPI, "cropBoxPx": item["box"]},
             "geometryFreeze": {"referenceHeightMapYFrontToBackXLeftToRight": H, "note": "사람이 그림에서 읽은 높이표(앞줄→뒷줄, 왼쪽→오른쪽). 카메라 맞추기 전에 고정."}}
    mpath = os.path.join(root, "independent", "model.json"); write_json(mpath, model); model_sha = sha256(mpath)
    cells = cells_from_heights(H); F = LineFit(g, 90); M, s = fit_camera(F, cells, item["camera0"])
    geo = geometry_check(F, H, M, 6)
    size = F.size; ids = render(cells, M, size, PAD); target = edges(ids)
    vis = visible_cells(ids, cells); hidden = sorted(set(cells) - vis)
    all_hidden_removed = np.array_equal(edges(render(sorted(vis), M, size, PAD)), target)
    each_hidden_ok = all(np.array_equal(edges(render([c for c in cells if c != h], M, size, PAD)), target) for h in hidden)
    # 바닥부터 쌓인 기둥만(그림 + 바닥 채움): 둘레 한 칸 넓힌 격자에서 기둥 하나를 다른 높이(0~6)로 바꿔도 그림이 같은 경우
    def column_variants():
        for d in range(-1, len(H) + 1):
            for x in range(-1, len(H[0]) + 1):
                h = H[d][x] if 0 <= d < len(H) and 0 <= x < len(H[0]) else 0
                for nh in range(0, 7):
                    if nh == h: continue
                    yield (x, d, nh), [c for c in cells if not (c[0] == x and c[1] == d)] + [(x, d, u) for u in range(nh)]
    def tops_shown(cs, ids2):
        top = {}
        for c in cs: top[(c[0], c[1])] = max(top.get((c[0], c[1]), -1), c[2])
        vf = visible_faces(ids2, cs)
        return all(((x, d, u), (0, 0, 1)) in vf for (x, d), u in top.items())
    same_drawing, same_and_tops = [], []
    for key, cs in column_variants():
        ids2 = render(cs, M, size, PAD)
        if np.array_equal(edges(ids2), target):
            same_drawing.append(list(key))
            if tops_shown(cs, ids2): same_and_tops.append(list(key))
    reading_tops_shown = tops_shown(cells, ids)
    paint = histogram(len(ns) for ns in exposed(cells).values())   # 바닥면 포함 모든 겉면
    contacts = sum(1 for c in cells for n in DIRS[::2] if (c[0]+n[0], c[1]+n[1], c[2]+n[2]) in set(cells))
    paint_ok = sum(k * v for k, v in enumerate(paint)) == 6 * len(cells) - 2 * contacts and sum(paint) == len(cells)
    ok = s[1] < 0.5 and s[2] > 0.95 and geo["readingBeatsAllDistinguishableAlternatives"] and each_hidden_ok and all_hidden_removed and reading_tops_shown and paint_ok
    result = {"modelFileSha256": model_sha, "modelUnchangedAfter": sha256(mpath) == model_sha,
              "status": {"evidence": "verified" if ok else "failed", "release": "locked", "releaseReason": "원본 조건만으로는 입체가 하나로 정해지지 않음"},
              "geometry": geo,
              "conclusions": {
                  "originalOnlyUnique": not (len(hidden) > 0 and each_hidden_ok),
                  "originalOnly": {"hiddenCells": [list(c) for c in hidden], "candidateLowerBound": 2 ** len(hidden), "allHiddenRemovedSameDrawing": all_hidden_removed},
                  "originalPlusGroundFilledOnlyUnique": len(same_drawing) == 0,
                  "originalPlusGroundFilled": {"search": "grounded columns on the 4x4 footprint widened by one ring, one column changed to height 0-6", "sameDrawingAlternatives": same_drawing},
                  "minimalStructuralRepair": {"clauses": ["바닥부터 빈틈없이 쌓은 기둥", "모든 기둥의 윗면이 그림에 보임"], "readingSatisfiesClauses": reading_tops_shown,
                                              "search": "same one-column neighbourhood", "candidateCount": 1 + len(same_and_tops), "alternatives": same_and_tops}},
              "witnesses": [{"heights": H, "cubeCount": len(cells), "exteriorPaint": {"rule": "바닥면 포함 모든 겉면", "histogram": paint, "contactPairs": contacts, "paintedFaces": sum(k * v for k, v in enumerate(paint))}}],
              "camera": {**camera_json(M, s), "coefficients": {"order": ["offset", "x", "depth", "up"], "u": [round(float(M[0][3]), 6)] + [round(float(v), 6) for v in M[0][:3]], "v": [round(float(M[1][3]), 6)] + [round(float(v), 6) for v in M[1][:3]]}}}
    write_json(os.path.join(root, "independent", "result.json"), result)
    return {"ok": ok, "histogram": paint, "hidden": len(hidden), "groundFilledAlternatives": same_drawing, "repairCount": 1 + len(same_and_tops), "fit": s[1:], "geo": geo["smallestEdgeMarginPx"]}

# ------------------------------------------------------------------ 예제 3-3
def build_example3(out, pages):
    item = SOURCE_READING["example3"]; root = os.path.join(out, "example3"); ob = item["observed"]
    g, crop_sha = crop(pages, item, item["box"], os.path.join(root, "source", "example3.png"))
    # 후보: 가로 X, 깊이 D, 높이 H 직육면체의 앞-오른쪽 모서리에서 w×d 홈을 판 ㄴ자 기둥(1~20 범위 전수)
    def search(use_right):
        out_ = []
        for X, D, Hh in itertools.product(range(1, 21), repeat=3):
            for w in range(0, X):
                for d in range(0, D):
                    if (w == 0) != (d == 0): continue
                    if Hh * (X * D - w * d) != item["totalFromText"]: continue
                    if Hh != ob["frontHeight"] or X - w != ob["frontLeftWidth"] or X != ob["backWidth"]: continue
                    if use_right and D - d != ob["rightBackDepth"]: continue
                    out_.append({"X": X, "depth": D, "H": Hh, "notchWidth": w, "notchDepth": d})
        return out_
    count_only = search(False); matching = search(True)
    m = matching[0] if len(matching) == 1 else None
    heights = [[m["H"] if (dd >= m["notchDepth"] or x < m["X"] - m["notchWidth"]) else 0 for x in range(m["X"])] for dd in range(m["depth"])] if m else None
    model = {"sourceItem": "6-2-u3-e3-example-3", "label": item["label"], "pdfPage": item["page"], "printedPage": item["printedPage"], "pdfSha256": PDF_SHA256,
             "source": {"path": "source/example3.png", "sha256": crop_sha, "renderDpi": DPI, "cropBoxPx": item["box"]},
             "humanReadCounts": ob, "totalFromText": item["totalFromText"],
             "geometry": {"heights": heights, "rowWidthsFrontToBack": [sum(1 for h in row if h) for row in heights] if heights else None, "coordinateFrame": "[x, depth, up]; depth 0 = front"}}
    mpath = os.path.join(root, "independent", "model.json"); write_json(mpath, model); model_sha = sha256(mpath)   # 카메라 맞추기 전에 봉인
    cells = cells_from_heights(heights); F = LineFit(g, 90); M, s = fit_camera(F, cells, item["camera0"])
    geo = geometry_check(F, heights, M, m["H"] + 1, item["totalFromText"])
    palette = {(1,0,0): "red", (-1,0,0): "blue", (0,0,1): "red", (0,0,-1): None, (0,-1,0): "red", (0,1,0): "blue"}   # 오른쪽·위·앞 빨강, 왼쪽·뒤 파랑, 바닥 없음
    def colour(cs, pal):
        recs = []
        for c, ns in sorted(exposed(cs).items(), key=lambda kv: (kv[0][1], kv[0][0], kv[0][2])):
            red = sum(1 for n in ns if pal[n] == "red"); blue = sum(1 for n in ns if pal[n] == "blue")
            recs.append({"cell": list(c), "red": red, "blue": blue, "painted": red + blue})
        return recs, sum(1 for r in recs if r["red"] == 2), sum(1 for r in recs if r["painted"] > 0)
    recs, q1, q2 = colour(cells, palette)
    # 다른 방법: 칸 좌표로 바로 셈(빨간 면 = x 끝/앞 끝/맨 위 + 홈 벽)
    X, D, Hh, w, d = m["X"], m["depth"], m["H"], m["notchWidth"], m["notchDepth"]
    def red_by_coord(x, dd, u):
        r = int(u == Hh - 1)
        r += int(dd == 0 or (dd == d and x >= X - w))                # 앞면 또는 홈 앞면
        r += int(x == X - 1 or (x == X - w - 1 and dd < d))           # 오른쪽 면 또는 홈 옆벽
        return r
    coord_ok = all(red_by_coord(*r["cell"]) == r["red"] for r in recs)
    neg = []
    for name, pal in [("bottom painted blue", {**palette, (0,0,-1): "blue"}), ("hidden back/left painted red", {**palette, (-1,0,0): "red", (0,1,0): "red"}),
                      ("notch walls treated as unpainted", None)]:
        if pal is None:
            recs2 = [{**r, "red": r["red"] - int((r["cell"][1] == d and r["cell"][0] >= X - w) and r["cell"][1] != 0) - int(r["cell"][0] == X - w - 1 and r["cell"][1] < d)} for r in recs]
            a1 = sum(1 for r in recs2 if r["red"] == 2); a2 = sum(1 for r in recs2 if r["red"] + r["blue"] > 0)
        else:
            _, a1, a2 = colour(cells, pal)
        neg.append({"name": name, "q1": a1, "q2": a2, "pass": (a1, a2) != (q1, q2)})
    ok = s[1] < 0.5 and s[2] > 0.85 and geo["readingBeatsAllDistinguishableAlternatives"] and geo["indistinguishableRuledOutByTextCount"] and len(matching) == 1 and len(recs) == item["totalFromText"] and coord_ok and all(n["pass"] for n in neg)
    result = {"seal": {"modelSha256": model_sha, "beforeCameraFit": True, "modelUnchangedAfter": sha256(mpath) == model_sha},
              "status": {"evidence": "verified" if ok else "failed", "release": "locked"},
              "sourceDecision": {"status": "verified-within-explicit-diagram-contract" if ok else "failed", "contract": "보이는 칸 수 + 글의 350개, 바닥부터 빈틈없이 쌓음"},
              "candidates": {"search": "X,D,H 1..20 and front-right notch w×d", "countOnly": count_only, "matching": matching},
              "geometry": geo,
              "independentMethods": {"sixNeighborsColorFaces": {"records": recs}, "coordinateRule": {"agreesWithSixNeighbors": coord_ok}},
              "answers": {"q1": {"question": "두 면에 빨간색이 칠해진 쌓기나무", "value": q1}, "q2": {"question": "한 면이라도 색이 칠해진 쌓기나무", "value": q2}},
              "negativeFixtures": neg,
              "projection": {**camera_json(M, s), "order": ["offset", "x", "depth", "up"], "u": [round(float(M[0][3]), 6)] + [round(float(v), 6) for v in M[0][:3]], "v": [round(float(M[1][3]), 6)] + [round(float(v), 6) for v in M[1][:3]]}}
    write_json(os.path.join(root, "independent", "result.json"), result)
    return {"ok": ok, "matching": matching, "countOnly": len(count_only), "q": [q1, q2], "fit": s[1:], "geo": geo["smallestEdgeMarginPx"]}

# ------------------------------------------------------------------ Mission 5
def build_mission5(out, pages):
    item = SOURCE_READING["mission5"]; root = os.path.join(out, "mission5"); H = item["heights"]
    g, crop_sha = crop(pages, item, item["box"], os.path.join(root, "mission5-source.png"))
    model = {"sourceItem": "6-2-u3-e3-mission-5", "label": item["label"], "pdfPage": item["page"], "printedPage": item["printedPage"], "pdfSha256": PDF_SHA256,
             "source": {"path": "mission5-source.png", "sha256": crop_sha, "renderDpi": DPI, "cropBoxPx": item["box"]},
             "coordinateFrame": "H[r][x]; r 0 = back row → 3 = front row (light faces run along r), x along the dark-face rows", "H": H}
    write_json(os.path.join(root, "model.json"), model)
    cells = cells_from_heights(H); F = LineFit(g, item["lineThreshold"]); M, s = fit_camera(F, cells, item["camera0"])
    geo = geometry_check(F, H, M, 4, item["totalFromText"])
    faces = exposed(cells)
    painted = {c: [n for n in ns if not (n == (0, 0, -1) and c[2] == 0)] for c, ns in faces.items()}   # 밑면(바닥에 닿은 면)만 빼고 칠함
    hist = histogram(len(v) for v in painted.values())
    total_faces = sum(len(v) for v in faces.values()); painted_faces = sum(len(v) for v in painted.values()); floor = sum(1 for c in cells if c[2] == 0)
    n2 = hist[2]; e2 = item["twoFaceAreaFromText"] / (2 * n2); edge = round(e2 ** 0.5)
    arith = {"exactlyTwoPainted": n2, "edgeSquaredCm2": e2, "edgeCm": edge, "edgeIsInteger": edge * edge == e2, "cubeCount": len(cells),
             "originalVolumeCm3": len(cells) * edge ** 3, "originalTotalSurfaceAreaCm2": total_faces * edge * edge, "externalFaceCount": total_faces, "paintedFaceCount": painted_faces, "floorFaceCount": floor}
    geometry_pass = s[1] < 0.5 and s[2] > 0.75 and geo["readingBeatsAllDistinguishableAlternatives"] and geo["indistinguishableRuledOutByTextCount"] and len(cells) == item["totalFromText"]
    math_pass = arith["edgeIsInteger"] and total_faces - painted_faces == floor and sum(hist) == len(cells) and sum(k * v for k, v in enumerate(hist)) == painted_faces
    sealed = {"model.json": sha256(os.path.join(root, "model.json")).upper(), "mission5-source.png": crop_sha.upper()}
    result = {"seal": {"files": sealed}, "gate": {"geometryPass": geometry_pass, "mathPass": math_pass, "unlock": False, "unlockReason": "학습자 공개 검수 전"},
              "geometry": geo, "camera": camera_json(M, s), "arithmetic": arith,
              "directSixNeighbor": {"rule": "밑면을 제외한 모든 겉면", "histogram": hist}}
    write_json(os.path.join(root, "result.json"), result)
    return {"geometryPass": geometry_pass, "mathPass": math_pass, "histogram": hist, "arith": arith, "fit": s[1:], "geo": geo["smallestEdgeMarginPx"]}

# ------------------------------------------------------------------ Mission 6
def build_mission6(out, pages):
    item = SOURCE_READING["mission6"]; root = os.path.join(out, "mission6"); fp = item["footprint"]
    g, crop_sha = crop(pages, item, item["box"], os.path.join(root, "mission6-source.png"))
    columns = sum(map(sum, fp)); height = item["totalFromText"] // columns
    H = [[v * height for v in row] for row in fp]
    cells = cells_from_heights(H); F = LineFit(g, item["lineThreshold"]); M, s = fit_camera(F, cells, item["camera0"])
    geo = geometry_check(F, H, M, height + 1, item["totalFromText"])
    def solve(h):
        Hv = [[v * h for v in row] for row in fp]; cs = cells_from_heights(Hv)
        hist = histogram(len(ns) for ns in exposed(cs).values())   # 밑면 포함 모든 겉면
        # 다른 방법: 기둥마다 옆이 트인 방향 수 k → 맨 위·맨 아래 칸은 k+1, 가운데 칸은 k (h≥2)
        alt = [0] * 7
        for d, row in enumerate(fp):
            for x, on in enumerate(row):
                if not on: continue
                k = sum(1 for dx, dd in [(1,0),(-1,0),(0,1),(0,-1)] if not (0 <= d + dd < len(fp) and 0 <= x + dx < len(row) and fp[d + dd][x + dx]))
                if h == 1: alt[k + 2] += 1
                else: alt[k + 1] += 2; alt[k] += h - 2
        return Hv, cs, hist, hist == alt
    Hs, cs0, hist0, agree0 = solve(height)
    ok = s[1] < 0.5 and s[2] > 0.75 and geo["readingBeatsAllDistinguishableAlternatives"] and geo["indistinguishableRuledOutByTextCount"] and columns * height == item["totalFromText"] and height == item["layersCounted"] and agree0
    result = {"status": "PASS_INDEPENDENT_SOURCE_GEOMETRY_AND_MATH_PRIVATE_ONLY" if ok else "FAIL",
              "sourceIntegrity": {"image": "mission6-source.png", "imageSha256": crop_sha, "pdfSha256": PDF_SHA256, "pdfPage": item["page"], "printedPage": item["printedPage"], "renderDpi": DPI, "cropBoxPx": item["box"]},
              "geometry": {"H": H, "coordinateFrame": "H[depth][x]; depth 0 = front row", "footprintColumns": columns, "heightFrom140": height, "layersCountedInPicture": item["layersCounted"], **geo},
              "math": {"histogram": hist0, "oneFacePainted": hist0[1], "unpainted": hist0[0], "columnRuleAgrees": agree0},
              "projection": {"camera": {**camera_json(M, s), "order": ["x", "up", "depth", "offset"], "u": [round(float(M[0][i]), 6) for i in (0, 2, 1, 3)], "v": [round(float(M[1][i]), 6) for i in (0, 2, 1, 3)]}}}
    write_json(os.path.join(root, "independent", "result.json"), result)
    pool = []
    for h in MISSION6_VARIANT_HEIGHTS:
        Hv, cs, hist, agree = solve(h)
        pool.append({"height": h, "cubeCount": len(cs), "histogram": hist, "rendererHeightGrid": Hv[::-1], "rendererFrame": "rows back→front (source rows reversed)", "columnRuleAgrees": agree})
    write_json(os.path.join(root, "variant-pool-result.json"), {"status": "passed-private-candidate-math-only" if all(p["columnRuleAgrees"] for p in pool) else "failed", "candidates": pool})
    return {"ok": ok, "histogram": hist0, "pool": [p["histogram"] for p in pool], "fit": s[1:], "geo": geo["smallestEdgeMarginPx"]}

def main():
    root = os.environ.get("HSE_EVIDENCE_ROOT")
    if not root or not os.path.isabs(root): sys.exit("HSE_EVIDENCE_ROOT(저장소 밖 절대 경로)를 지정하세요")
    repo = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "..", ".."))
    if os.path.commonpath([repo, os.path.abspath(root)]) == repo: sys.exit("증거 폴더는 저장소 밖이어야 합니다")
    out = os.path.join(root, "painted")
    _, pages = prepare(out)
    only = sys.argv[1:] or ["example2", "exploration", "example3", "mission5", "mission6"]
    report = {}
    for name in only: report[name] = globals()["build_" + name](out, pages); print(name, json.dumps(report[name], ensure_ascii=False, default=str), flush=True)

if __name__ == "__main__":
    main()
