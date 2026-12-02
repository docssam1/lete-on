#!/usr/bin/env python3
"""Independent audit of completion A's serialized questions, not build inputs.

Reads the FINAL rendered question text, visible SVG labels and actual shaded
coordinates. All numerical checks use Fraction; q20 and q25 enumerate the
answer domain, and student/candy questions check every intermediate count.
"""
from fractions import Fraction as Q
from html import unescape
from html.parser import HTMLParser
from pathlib import Path
import json
import re
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parent
DATA=ROOT/"source-difficulty-job15-completion-a.js"
NUM=r"\d+(?:\.\d+)?(?: \d+/\d+|/\d+)?"
ATOM=r"(?:"+NUM+r")"
EXPR=ATOM+r"(?:\s*[+−×÷-]\s*"+ATOM+r")*"
CHAIN=re.compile(EXPR+r"(?:\s*=\s*"+EXPR+r")+")


def number(value):
    value=value.strip()
    if " " in value:
        whole,part=value.split()
        return Q(whole)+Q(part)
    return Q(value)


def text(html):
    class Reader(HTMLParser):
        def __init__(self):
            super().__init__(); self.out=[]
        def handle_data(self,value):
            self.out.append(value)
        def handle_endtag(self,tag):
            if tag in {"p","div"}: self.out.append(" ")
    p=Reader(); p.feed(html)
    return re.sub(r"\s+"," ","".join(p.out)).strip()


def expression(value):
    # A tiny arithmetic parser with multiplication precedence. No eval, floats,
    # source generator function or parameter manifest is involved.
    tokens=re.findall(NUM+r"|[+−×÷-]",value)
    total=Q(0); term=number(tokens[0]); sign=1
    for i in range(1,len(tokens),2):
        op,num=tokens[i],number(tokens[i+1])
        if op=="×": term*=num
        elif op=="÷": term/=num
        else:
            total+=sign*term;term=num;sign=1 if op=="+" else -1
    return total+sign*term


def equations(solution):
    checked=0
    for match in CHAIN.finditer(text(solution)):
        sides=[expression(s) for s in match.group().split("=")]
        assert len(set(sides))==1, f"Incorrect solution equality: {match.group()}"
        checked+=len(sides)-1
    return checked


def glyph_value(elements):
    values=[(e.text or "").strip() for e in elements if (e.text or "").strip()!="cm"]
    if len(values)==1: return number(values[0].removesuffix("cm"))
    assert len(values)==3 and all(v.isdigit() for v in values),values
    whole,numerator,denominator=map(int,values)
    assert 0<numerator<denominator
    return Q(whole)+Q(numerator,denominator)


def polygon(path):
    coordinates=[Q(n) for n in re.findall(r"-?\d+(?:\.\d+)?",path)]
    assert len(coordinates)%2==0
    return list(zip(coordinates[::2],coordinates[1::2]))


def area(points):
    return abs(sum(x*v-y*u for (x,y),(u,v) in zip(points,points[1:]+points[:1])))/2


def rect_points(element):
    x,y,w,h=[Q(element.attrib[a]) for a in ["x","y","width","height"]]
    return [(x,y),(x+w,y),(x+w,y+h),(x,y+h)]


def seconds(value):
    minutes=re.search(r"(\d+)분",value)
    secs=re.search(r"(\d+)초",value)
    assert minutes or secs,value
    if secs: assert 0<=int(secs.group(1))<60
    return (int(minutes.group(1))*60 if minutes else 0)+(int(secs.group(1)) if secs else 0)


def audit(type_id,level,item):
    p=text(item["prompt"]);s=text(item["solution"]);ans=item["answer"]
    assert not re.search(r"NaN|Infinity|undefined",p+s+ans)
    assert not re.search(r"방정식|연립|이항|미지수|[xy]\s*=",s)
    assert not re.search(r"÷\s*\d+/\d+",s),"Use elementary equal-part reasoning"
    assert item.get("answerVisual","")==""
    n=int(re.search(r"practice-(\d+)-",type_id).group(1))
    domain_count=0

    if n==3:
        svg=ET.fromstring(re.search(r"<svg\b.*?</svg>",item["prompt"],re.S).group())
        white_group=next(g for g in svg.findall("g") if g.get("data-white-width"))
        total_group=next(g for g in svg.findall("g") if g is not white_group)
        width=glyph_value(total_group.findall("text"))
        white=glyph_value(white_group.findall("g/text"))
        height=glyph_value([e for e in svg.findall("text") if Q(e.get("x"))>=320])
        assert 0<white<width and height>0
        assert number(white_group.get("data-white-width").removesuffix("cm"))==white
        assert number(ans.removesuffix("cm²"))==(width-white)*height
        outer=next(r for r in svg.findall("rect") if r.get("fill")=="white")
        shade=next(r for r in svg.findall("rect") if r.get("data-shaded")=="true")
        ox,oy,ow,oh=[Q(outer.get(a)) for a in ["x","y","width","height"]]
        sx,sy,sw,sh=[Q(shade.get(a)) for a in ["x","y","width","height"]]
        tolerance=Q(1,10**11)
        assert abs((sx-ox)/ow-white/width)<tolerance
        assert abs(sw/ow-(width-white)/width)<tolerance
        assert abs(sx+sw-ox-ow)<tolerance and sy==oy and sh==oh
        if level=="easy": assert width.denominator==white.denominator==2
        else: assert width.denominator!=white.denominator and min(width.denominator,white.denominator)>=3
    elif n==6:
        speed=Q(re.search(r"한 시간에 (\d+)km",p).group(1))
        h,m=map(int,re.search(r"같은 빠르기로 (\d+)시간 (\d+)분",p).groups())
        assert 0<m<60 and h>0
        assert number(ans.removesuffix("km"))==speed*Q(60*h+m,60)
        assert f"{m}/60" in s
        assert m==30 if level=="easy" else m!=30
    elif n==20:
        count=int(re.search(r"다음 (\d+)개의",p).group(1))
        base=Q(re.search(r"중에서 분수 (\d+/\d+)에 자연수를 곱하여",p).group(1))
        fractions=re.findall(r"(\d+)/(\d+)",p)
        assert len(fractions)==5
        listed=[tuple(map(int,f)) for f in fractions[1:]]
        denom=listed[0][1]
        assert [a for a,b in listed]==[1,2,3,count]
        assert all(b==denom for a,b in listed)
        # The statement asks base * natural number = a listed number.
        # It does NOT ask whether base * listed number is natural.
        selected=[i for i in range(1,count+1) if (Q(i,denom)/base).denominator==1]
        domain_count=count
        assert int(ans.removesuffix("개"))==len(selected)>0
        assert (denom==base.denominator) if level=="easy" else (denom!=base.denominator)
        enumeration=re.search(r"1부터 \d+까지 \d+의 배수는 ([\d, ]+)입니다",s)
        assert enumeration
        assert list(map(int,enumeration.group(1).split(",")))==selected
        step=selected[0]
        assert selected[-1]<=count<selected[-1]+step
    elif n==25:
        match=re.search(r"1/(\d+)×1/□\s*>\s*1/(\d+)",p)
        assert match, "Strict > sign is required"
        denominator,right_denominator=map(int,match.groups())
        # Beyond right_denominator the left side is <= 1/right_denominator.
        selected=[i for i in range(1,right_denominator+2) if Q(1,denominator*i)>Q(1,right_denominator)]
        domain_count=right_denominator+1
        assert list(map(int,ans.split(",")))==selected
        if level=="hard":
            assert right_denominator%denominator==0
            boundary=right_denominator//denominator
            assert boundary not in selected and Q(1,denominator*boundary)==Q(1,right_denominator)
        else: assert right_denominator%denominator!=0
    elif n==35:
        svg=ET.fromstring(re.search(r"<svg\b.*?</svg>",item["prompt"],re.S).group())
        side=glyph_value(svg.findall("text"))
        rectangles=svg.findall("rect")
        outer=rect_points(next(r for r in rectangles if r.get("data-shaded")!="true"))
        shaded=rect_points(next(r for r in rectangles if r.get("data-shaded")=="true"))
        middle=polygon(next(x.get("d") for x in svg.findall("path") if x.get("d","").endswith("Z")))
        def midpoints(points):
            return {((x+u)/2,(y+v)/2) for (x,y),(u,v) in zip(points,points[1:]+points[:1])}
        assert set(middle)==midpoints(outer)
        assert set(shaded)==midpoints(middle)
        assert area(middle)/area(outer)==Q(1,2) and area(shaded)/area(outer)==Q(1,4)
        assert number(ans.removesuffix("cm²"))==side*side*area(shaded)/area(outer)
        assert "절반" in s and "1/4" in s
        assert side.denominator<=4 if level=="easy" else side.denominator>=5
    elif n==44:
        train=Q(re.search(r"길이가 (\d+)m인 기차",p).group(1))
        tunnel=Q(re.search(r"길이가 (\d+(?:\.\d+)?)km인 터널",p).group(1))*1000
        crossing=re.search(r"통과하는 데 걸린 시간은 (.+?)이다",p).group(1)
        travel=re.search(r"같은 빠르기로 (.+?) 동안",p).group(1)
        cross_seconds,travel_seconds=seconds(crossing),seconds(travel)
        # A complete crossing moves the front through tunnel PLUS train length.
        expected=(train+tunnel)*Q(travel_seconds,cross_seconds)
        assert number(ans.removesuffix("m"))==expected
        assert "터널 길이와 기차 길이의 합" in s
        assert cross_seconds==60 if level=="easy" else cross_seconds%60!=0
    elif n==53:
        rates=[Q(x) for x in re.findall(r"\d+/\d+",p)]
        assert len(rates)==3 and all(0<r<1 for r in rates)
        glasses=int(re.search(r"(\d+)명이면",p).group(1))
        total=number(ans.removesuffix("명"))
        assert total.denominator==1
        sizes=[total]
        for rate in rates:
            sizes.append(sizes[-1]*rate)
            assert sizes[-1].denominator==1 and sizes[-1]>0
            assert (sizes[-2]-sizes[-1]).denominator==1
        assert sizes[-1]==glasses
        previous=Q(glasses)
        for rate,expected in zip(reversed(rates),reversed(sizes[:-1])):
            assert (previous/rate.numerator).denominator==1
            previous=previous/rate.numerator*rate.denominator
            assert previous==expected
        assert all(r.numerator==1 for r in rates) if level=="easy" else all(r.numerator>1 for r in rates[1:])
    elif n==55:
        removed=[Q(x) for x in re.findall(r"\d+/\d+",p)]
        assert len(removed)==4 and all(0<r<1 for r in removed)
        final=int(re.search(r"(\d+)개가 남았다",p).group(1))
        total=number(ans.removesuffix("개"));assert total.denominator==1
        remaining=total; stages=[remaining]
        for rate in removed:
            taken=remaining*rate
            assert taken.denominator==1 and taken>0
            remaining-=taken
            assert remaining.denominator==1 and remaining>0
            stages.append(remaining)
        assert remaining==final
        for rate,expected in zip(reversed(removed),reversed(stages[:-1])):
            remain_rate=1-rate
            assert (remaining/remain_rate.numerator).denominator==1
            remaining=remaining/remain_rate.numerator*remain_rate.denominator
            assert remaining==expected
        assert remaining==total
        assert all(r.numerator==1 for r in removed) if level=="easy" else sum(r.numerator>1 for r in removed)>=2
    else: raise AssertionError(type_id)
    return equations(item["solution"]),domain_count


def main():
    data=json.JSONDecoder().raw_decode(DATA.read_text().split("|| {}, ",1)[1])[0]
    assert len(data)==8
    count=checked_equations=enumerated=0
    for type_id,pool in data.items():
        seen=set()
        for level in ["easy","hard"]:
            assert len(pool[level])==9
            assert len({q["answer"] for q in pool[level]})==9
            for i,item in enumerate(pool[level]):
                try:
                    key=re.sub(r'\sdata-(?:source-item-id|pool-index)="[^"]*"',"",item["prompt"])
                    assert key not in seen,"Repeated question"
                    seen.add(key)
                    eq,domain=audit(type_id,level,item)
                    checked_equations+=eq;enumerated+=domain;count+=1
                except Exception as error:
                    raise AssertionError(f"{type_id}/{level}/{i}: {error}") from error
    print(json.dumps({"types":len(data),"questions":count,"exactRationalChecks":count,"svgGeometryAndVisibleLabelChecks":36,"solutionEqualities":checked_equations,"enumeratedCandidates":enumerated,"integerStageQuestions":36,"difficultyChecks":count,"failures":0}))


if __name__=="__main__":
    main()
