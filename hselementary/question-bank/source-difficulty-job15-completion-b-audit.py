#!/usr/bin/env python3
"""Independent rendered-question audit for job15 completion B.

This checker never imports the build script or its input cases. It reads the
serialized prompt, visible matrix cells and SVG coordinates, then recomputes
the answers with exact Fraction arithmetic. Normal questions are read through
their unchanged public build APIs only for duplicate detection.
"""
from fractions import Fraction as Q
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import subprocess
import xml.etree.ElementTree as ET

ROOT = Path(__file__).resolve().parent
DATA = ROOT / "source-difficulty-job15-completion-b.js"
NUM = r"\d+(?: \d+/\d+|/\d+)?"


def number(value):
    value = value.strip()
    if " " in value:
        whole, fraction = value.split()
        return Q(whole) + Q(fraction)
    return Q(value)


class Visible(HTMLParser):
    def __init__(self):
        super().__init__()
        self.parts = []
        self.matrices = []
        self.matrix = None
        self.depth = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "span" and "u2p81-matrix" in attrs.get("class", "").split():
            assert self.matrix is None
            self.matrix, self.depth = [], 1
        elif self.matrix is not None and tag == "span":
            self.depth += 1

    def handle_endtag(self, tag):
        if self.matrix is not None and tag == "span":
            self.depth -= 1
            if self.depth == 0:
                assert len(self.matrix) == 4, self.matrix
                self.matrices.append(self.matrix)
                self.matrix = None
        if tag in {"p", "div"}:
            self.parts.append(" ")

    def handle_data(self, text):
        self.parts.append(text)
        if self.matrix is not None and text.strip():
            self.matrix.append(text.strip())


def visible(html):
    parser = Visible()
    parser.feed(html)
    return re.sub(r"\s+", " ", "".join(parser.parts)).strip(), parser.matrices


def values(text):
    return [number(x) for x in re.findall(NUM, text)]


def polygon_area(points):
    assert len(points) >= 3
    return abs(sum(x*v-y*u for (x,y),(u,v) in zip(points,points[1:]+points[:1]))) / 2


def path_points(path):
    nums = [Q(x) for x in re.findall(r"-?\d+(?:\.\d+)?", path)]
    assert len(nums) % 2 == 0
    return list(zip(nums[::2], nums[1::2]))


def normalize(prompt):
    text, matrices = visible(prompt)
    # Include actual geometry: different shaded locations are different tasks.
    paths = re.findall(r'\bd="([^"]+)"', prompt)
    return json.dumps([text,matrices,paths],ensure_ascii=False,separators=(",",":"))


def audit_item(type_id, item):
    prompt, matrices = visible(item["prompt"])
    sol, _ = visible(item["solution"])
    answer = item["answer"]
    assert not re.search(r"NaN|undefined|Infinity", prompt+sol+answer)
    assert not re.search(r"(?:방정식|미지수|이항|연립|[xy]\s*=)", sol)
    assert not re.search(r"÷\s*\d+/\d+", sol), "Use equal parts, not fraction division"
    assert item.get("answerVisual", "") == ""
    n = int(re.search(r"practice-(\d+)-", type_id).group(1))

    if n == 46:
        v = values(prompt)
        assert len(v)==5 and v[0]==v[2] and v[1]==v[3]
        subtracted, multiplier, _, _, wrong = v
        assert multiplier.denominator==1 and multiplier>1 and subtracted>0
        # Reconstruct the unknown start and replay both operations independently.
        start = wrong-multiplier+subtracted
        expected = (start-subtracted)*multiplier
        assert start>subtracted and number(answer)==expected
        assert start-subtracted+multiplier==wrong
    elif n == 47:
        v=values(prompt)
        assert len(v)==2
        total,difference=v
        larger=(total+difference)/2
        smaller=(total-difference)/2
        assert 0<smaller<larger<1
        product=larger*smaller
        assert Q(answer)==product.numerator*product.denominator
    elif n == 48:
        v=values(prompt)
        assert len(v)==2 and v[0]==v[1] and 0<v[0]<1
        width,height=1+v[0],1-v[1]
        expected=width*height
        assert answer.endswith("배") and number(answer[:-1])==expected
    elif n == 49:
        v=values(prompt)
        assert len(v)==2
        perimeter,ratio=v
        assert perimeter>0 and 0<ratio<1
        av=values(answer)
        assert len(av)==2 and answer.startswith("가로 ") and "세로 " in answer
        width,height=av
        assert width>height>0 and 2*(width+height)==perimeter and height/width==ratio
    elif n == 50:
        assert len(matrices)==3 and matrices[0]==["㉮","㉯","㉰","㉱"]
        first,second=matrices[1:]
        assert first[1]=="□"
        a,c,d=map(number,[first[0],first[2],first[3]])
        a2,b2,c2,d2=map(number,second)
        rhs=number(re.search(r"=\s*("+NUM+r")$",prompt).group(1))
        blank=number(answer)
        second_value=a2*d2-b2*c2
        expected=(a*d+second_value-rhs)/c
        assert c>0 and c.denominator==1 and 0<blank<1
        assert blank==expected and a*d-c*blank>=0
        assert a*d-blank*c+second_value==rhs
        assert "첫째 약속 계산의 값" in sol and "여기에서 뺀 수" in sol
    elif n == 51:
        bus,taxi_rate,left=values(prompt)
        total=number(answer.removesuffix("km"))
        assert 0<bus<1 and 0<taxi_rate<1 and left>0 and total.denominator==1
        bus_km=total*bus
        taxi_km=(total-bus_km)*taxi_rate
        subway_km=bus_km/2+taxi_km
        assert total-bus_km-taxi_km-subway_km==left
        assert all(x>0 for x in [bus_km,taxi_km,subway_km])
        assert "한 부분은" in sol
    elif n == 52:
        svg = ET.fromstring(re.search(r"<svg\b.*?</svg>",item["prompt"],re.S).group())
        paths=list(svg.iter("path"))
        shaded=next(p for p in paths if p.get("data-shaded")=="true")
        boundary=next(p for p in paths if p is not shaded and p.get("d","").endswith("Z"))
        shaded_pts=path_points(shaded.attrib["d"])
        outer_pts=path_points(boundary.attrib["d"])
        assert len(outer_pts)==len(shaded_pts)==3
        A,B,C=outer_pts
        L,M,P=shaded_pts
        # Verify each marked point is an interior fifth-division on its side.
        for start,end,point in [(A,B,L),(B,C,M),(A,C,P)]:
            axis=0 if start[0]!=end[0] else 1
            fraction=(point[axis]-start[axis])/(end[axis]-start[axis])
            assert fraction in {Q(1,5),Q(2,5),Q(3,5),Q(4,5)}
            assert point==tuple(start[i]+fraction*(end[i]-start[i]) for i in [0,1])
        assert len(paths)==14, "Triangle outline plus shade and twelve fifth-division ticks"
        given=number(re.search(r"넓이가 ("+NUM+r")cm²",prompt).group(1))
        expected=given*polygon_area(outer_pts)/polygon_area(shaded_pts)
        assert 0<polygon_area(shaded_pts)<polygon_area(outer_pts)
        assert number(answer.removesuffix("cm²"))==expected
        assert "한 부분의 넓이는" in sol
    else:
        raise AssertionError(type_id)


def main():
    data=json.JSONDecoder().raw_decode(DATA.read_text().split("|| {}, ",1)[1])[0]
    assert len(data)==7
    sources={46:"p80-q46",47:"p80-q47",48:"p80-q48",49:"p81-q49",50:"p81-q50",51:"p81-q51",52:"p81-q52"}
    command="const out={}; for(const f of "+json.dumps(list(sources.values()))+") { const a=require('./source-5-2-u2-'+f+'-similar.js');out[a.source]=a.cases.map((_,i)=>a.build(i).prompt); } process.stdout.write(JSON.stringify(out));"
    normal=json.loads(subprocess.check_output(["node","-e",command],cwd=ROOT,text=True))
    total=0
    for type_id,pool in data.items():
        assert set(pool)=={"easy","hard"}
        seen=set(map(normalize,normal[type_id]))
        assert len(seen)==9
        for level in ["easy","hard"]:
            assert len(pool[level])==9
            assert len(set(q["answer"] for q in pool[level]))==9
            for i,item in enumerate(pool[level]):
                try:
                    key=normalize(item["prompt"])
                    assert key not in seen,"Duplicate with normal or another new question"
                    seen.add(key)
                    audit_item(type_id,item)
                except Exception as error:
                    raise AssertionError(f"{type_id}/{level}/{i}: {error}") from error
                total+=1
    print(json.dumps({"types":len(data),"questions":total,"exactRationalChecks":total,"duplicates":0,"svgCoordinateChecks":18,"matrixCellChecks":18,"failures":0}))


if __name__=="__main__":
    main()
