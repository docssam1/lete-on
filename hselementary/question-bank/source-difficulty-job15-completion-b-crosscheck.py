#!/usr/bin/env python3
"""Second-author mathematical review of the shipped group B pools.

Reads only the final data JS. It does not load the authoring builder or the
first author's audit. Fractions are recomputed from visible prompt values,
matrix cells and actual SVG coordinates.
"""
from fractions import Fraction as F
from html import unescape
from math import ceil, gcd, lcm
from pathlib import Path
from hashlib import sha256
import json
import re
import sys

NUMBER = r"\d+(?:\s+\d+/\d+|/\d+)?(?:\.\d+)?"
PREFIX = "5-2-u2-practice-"
SUFFIXES = ["46-correction-similar", "47-sum-difference-similar", "48-area-change-similar", "49-perimeter-similar", "50-matrix-similar", "51-transport-similar", "52-fifths-similar"]
COUNTS = {"correctionGridCandidates": 0, "sumDifferenceGridCandidates": 0, "matrixGridCandidates": 0, "triangleGeometry": 0}


def text(html):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]*>", "", html))).strip()


def fraction(value):
    parts = value.strip().split()
    return F(parts[0]) if len(parts) == 1 else F(parts[0]) + F(parts[1])


def capture(pattern, value):
    match = re.search(pattern, value)
    assert match, (pattern, value)
    return match.group(1)


def correction(question):
    prompt = text(question["prompt"])
    subtract = fraction(capture(rf"어떤 수에서 ({NUMBER})[을를] 빼고", prompt))
    times = fraction(capture(rf"빼고 ({NUMBER})[을를] 곱해야", prompt))
    added = fraction(capture(rf"빼고 ({NUMBER})[을를] 더했더니", prompt))
    wrong = fraction(capture(rf"계산 결과는 ({NUMBER})[이]?다", prompt))
    grid = lcm(subtract.denominator, added.denominator, wrong.denominator)
    candidates = []
    for units in range(1, ceil((wrong + subtract) * grid) + 1):
        COUNTS["correctionGridCandidates"] += 1
        original = F(units, grid)
        if original - subtract + added == wrong:
            candidates.append(original)
    assert len(candidates) == 1
    correct = (candidates[0] - subtract) * times
    assert fraction(question["answer"]) == correct


def sum_difference(question):
    prompt = text(question["prompt"])
    total = fraction(capture(rf"합은 ({NUMBER})이고", prompt))
    difference = fraction(capture(rf"차는 ({NUMBER})인", prompt))
    assert 0 < difference < total
    grid = 2 * lcm(total.denominator, difference.denominator)
    candidates = set()
    for units in range(1, int(total * grid)):
        COUNTS["sumDifferenceGridCandidates"] += 1
        first = F(units, grid)
        second = total - first
        if abs(first - second) == difference:
            candidates.add(tuple(sorted((first, second))))
    assert len(candidates) == 1
    first, second = next(iter(candidates))
    product = first * second
    assert question["answer"] == str(product.numerator * product.denominator)


def changed_area(question):
    prompt = text(question["prompt"])
    changes = re.findall(r"처음 길이의 (\d+/\d+)만큼", prompt)
    assert len(changes) == 2 and changes[0] == changes[1]
    change = F(changes[0])
    assert 0 < change < 1
    side = change.denominator
    difference = change.numerator
    # Count unit-square cells after extending columns and removing rows.
    cells = sum(1 for _ in range(side + difference) for _ in range(side - difference))
    expected = F(cells, side * side)
    assert F(question["answer"].removesuffix("배")) == expected


def rectangle(question):
    prompt = text(question["prompt"])
    perimeter = fraction(capture(rf"둘레의 길이가 ({NUMBER})m이고", prompt))
    ratio = fraction(capture(rf"세로가 가로의 ({NUMBER})만큼", prompt))
    match = re.fullmatch(rf"가로 ({NUMBER})m, 세로 ({NUMBER})m", question["answer"])
    assert match
    width, height = fraction(match[1]), fraction(match[2])
    assert min(width, height) > 0
    assert height / width == ratio
    assert width + height + width + height == perimeter
    # A positive fixed ratio makes perimeter strictly increase with either
    # dimension, so the directly verified dimensions give the unique answer.


def matrix(question):
    prompt = question["prompt"]
    cells = []
    for block in re.findall(r'<span class="u2p81-matrix"[^>]*>((?:<span>.*?</span>){4})</span>', prompt):
        cells.append(re.findall(r"<span>(.*?)</span>", block))
    assert len(cells) == 3 and cells[0] == ["㉮", "㉯", "㉰", "㉱"]
    assert cells[1][1] == "□"
    a, _, c, d = cells[1]
    a, c, d = fraction(a), fraction(c), fraction(d)
    e, f, g, h = map(fraction, cells[2])
    rhs = fraction(capture(rf" = ({NUMBER})</p>", prompt))
    assert min(a, c, d, e, f, g, h, rhs) > 0
    # Every known product and the RHS has a denominator dividing common.
    # Thus a possible reduced □ lies on the grid 1/(common*c.numerator).
    # Positive RHS and positive subtracted products bound □ from above.
    common = lcm((a*d).denominator, (e*h).denominator, (f*g).denominator, rhs.denominator)
    grid = common * c.numerator
    upper = (a*d + e*h) / c
    candidates = []
    for units in range(1, ceil(upper * grid) + 1):
        COUNTS["matrixGridCandidates"] += 1
        box = F(units, grid)
        first_grid = a*d - box*c
        second_grid = e*h - f*g
        if first_grid + second_grid == rhs:
            candidates.append(box)
    assert len(candidates) == 1, candidates
    assert fraction(question["answer"]) == candidates[0]
    assert gcd(candidates[0].numerator, candidates[0].denominator) == 1


def transport(question):
    prompt = text(question["prompt"])
    bus_fraction = F(capture(r"전체 거리의 (\d+/\d+)만큼은 버스", prompt))
    taxi_fraction = F(capture(r"나머지 거리의 (\d+/\d+)만큼은 택시", prompt))
    remaining = fraction(capture(rf"아직도 ({NUMBER})km", prompt))
    total = fraction(question["answer"].removesuffix("km"))
    # Simulate the stated trip forward with the candidate distance.
    bus = total * bus_fraction
    taxi = (total - bus) * taxi_fraction
    subway = bus / 2 + taxi
    assert min(bus, taxi, subway, remaining) > 0
    assert bus + taxi + subway + remaining == total
    # A positive fraction of a unit journey remains; therefore the trip's
    # remaining-distance condition has only one positive total distance.
    unit_bus = bus_fraction
    unit_taxi = (1 - unit_bus) * taxi_fraction
    unit_subway = unit_bus / 2 + unit_taxi
    assert 1 - unit_bus - unit_taxi - unit_subway > 0


def points(d):
    values = [F(value) for value in re.findall(r"-?\d+(?:\.\d+)?", d)]
    assert len(values) % 2 == 0
    return list(zip(values[::2], values[1::2]))


def polygon_area(polygon):
    return abs(sum(a[0]*b[1] - a[1]*b[0] for a, b in zip(polygon, polygon[1:] + polygon[:1]))) / 2


def triangle(question):
    prompt = question["prompt"]
    shaded_value = fraction(capture(rf"넓이가 ({NUMBER})cm²", text(prompt)))
    shaded = points(capture(r'<path data-shaded="true" d="([^"]+)"', prompt))
    outer = points(capture(r'<g fill="none"[^>]*><path d="([^"]+ Z)"', prompt))
    assert len(shaded) == len(outer) == 3
    assert outer == [(F(125),F(20)),(F(25),F(170)),(F(225),F(170))]
    assert all(0 <= x <= 255 and 0 <= y <= 195 for x, y in shaded)
    outer_area, shaded_area = polygon_area(outer), polygon_area(shaded)
    assert 0 < shaded_area < outer_area
    expected = shaded_value * outer_area / shaded_area
    assert fraction(question["answer"].removesuffix("cm²")) == expected
    a,b,c = outer
    left, bottom, right = shaded
    for vertex, start, end in [(left,a,b),(bottom,b,c),(right,a,c)]:
        ratios = [F(k,5) for k in range(1,5)]
        assert any(vertex == (start[0]+(end[0]-start[0])*ratio, start[1]+(end[1]-start[1])*ratio) for ratio in ratios)
    # Each of the twelve visible tick midpoints must mark exactly one fifth.
    all_paths = re.findall(r'<path(?: [^>]*)? d="([^"]+)"', prompt)
    tick_paths = [path for path in all_paths if "Z" not in path]
    assert len(tick_paths) == 12, len(tick_paths)
    tick_midpoints=[]
    for tick in tick_paths:
        first, second = points(tick)
        tick_midpoints.append(((first[0]+second[0])/2,(first[1]+second[1])/2))
    for start,end in [(a,b),(a,c),(b,c)]:
        for k in range(1,5):
            expected_tick=(start[0]+(end[0]-start[0])*F(k,5),start[1]+(end[1]-start[1])*F(k,5))
            assert any(abs(x-expected_tick[0])<F(1,10**10) and abs(y-expected_tick[1])<F(1,10**10) for x,y in tick_midpoints)
    outside = sorted([polygon_area([a,left,right]),polygon_area([b,left,bottom]),polygon_area([c,bottom,right])])
    assert sum(outside) + shaded_area == outer_area
    printed_products = re.findall(r"(\d+)/5×(\d+)/5=(\d+)/25", text(question["solution"]))
    assert len(printed_products) == 3
    printed_areas=[]
    for first,second,result in printed_products:
        assert int(first)*int(second)==int(result)
        printed_areas.append(outer_area*F(int(result),25))
    assert sorted(printed_areas) == outside
    COUNTS["triangleGeometry"] += 1


def main():
    data_file = Path(sys.argv[1]) if len(sys.argv)>1 else Path(__file__).with_name("source-difficulty-job15-completion-b.js")
    source=data_file.read_text()
    pools,_=json.JSONDecoder().raw_decode(source.split("|| {}, ",1)[1])
    assert set(pools)=={PREFIX+suffix for suffix in SUFFIXES}
    methods=[correction,sum_difference,changed_area,rectangle,matrix,transport,triangle]
    reviewed=0
    for suffix,method in zip(SUFFIXES,methods):
        identifier=PREFIX+suffix
        for level in ("easy","hard"):
            questions=pools[identifier][level]
            assert len(questions)==9
            for index,question in enumerate(questions):
                try:
                    method(question)
                    solution=text(question["solution"])
                    assert not re.search(r"\b[xyz]\b|1/n|÷\s*\d+/\d+",solution)
                except AssertionError as error:
                    raise AssertionError(f"{identifier}/{level}/{index}: {error}") from error
                reviewed+=1
    print(json.dumps({"status":"pass","dataSha256":sha256(data_file.read_bytes()).hexdigest(),"independentlyReviewed":reviewed,"types":7,"mathematicalMismatches":0,"elementarySolutionFlags":0,**COUNTS},indent=2))


if __name__=="__main__":
    main()
