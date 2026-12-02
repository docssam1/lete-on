#!/usr/bin/env python3
"""Second-author verification of the final C pools.

No C builder, input parameter manifest, or C audit implementation is imported.
The mathematical inputs come only from visible final prompts and SVG positions.
q61 tries every smaller unit-fraction denominator. q62 enumerates *all* bounded
numerator/denominator pairs using an independent positivity bound, rather than
the divisor construction used in the written solution.
"""
from fractions import Fraction as Q
from html.parser import HTMLParser
from pathlib import Path
from math import gcd
import json
import re
import xml.etree.ElementTree as ET

ROOT=Path(__file__).resolve().parent
DATA=ROOT/"source-difficulty-job15-completion-c.js"
NUM=r"\d+(?:\.\d+)?(?: \d+/\d+|/\d+)?"


def number(value):
    value=value.strip()
    if " " in value:
        whole,part=value.split()
        return Q(whole)+Q(part)
    return Q(value)


def text(html):
    class Reader(HTMLParser):
        def __init__(self): super().__init__();self.parts=[]
        def handle_data(self,s): self.parts.append(s)
        def handle_endtag(self,tag):
            if tag in {"p","div"}: self.parts.append(" ")
    p=Reader();p.feed(html)
    return re.sub(r"\s+"," ","".join(p.parts)).strip()


def expression(raw):
    tokens=re.findall(NUM+r"|[()+−×÷-]",raw)
    assert re.sub(r"\s+","","".join(tokens))==re.sub(r"\s+","",raw),raw
    pos=0
    def atom():
        nonlocal pos
        token=tokens[pos];pos+=1
        if token=="(":
            value=addition();assert tokens[pos]==")";pos+=1;return value
        return number(token)
    def product():
        nonlocal pos
        value=atom()
        while pos<len(tokens) and tokens[pos] in ["×","÷"]:
            op=tokens[pos];pos+=1;rhs=atom()
            value=value*rhs if op=="×" else value/rhs
        return value
    def addition():
        nonlocal pos
        value=product()
        while pos<len(tokens) and tokens[pos] in ["+","-","−"]:
            op=tokens[pos];pos+=1;rhs=product()
            value=value+rhs if op=="+" else value-rhs
        return value
    result=addition();assert pos==len(tokens),raw
    return result


def check_equalities(solution):
    count=0
    for match in re.finditer(r"[0-9\s+−×÷/().=\-]+",text(solution)):
        raw=match.group().strip(" .")
        if "=" not in raw: continue
        sides=[expression(s.strip()) for s in raw.split("=")]
        assert len(set(sides))==1, f"False displayed arithmetic: {raw}"
        count+=len(sides)-1
    return count


def integers(values):
    assert all(v.denominator==1 and v>0 for v in values),values


def check_item(type_id,level,item):
    p=text(item["prompt"]);s=text(item["solution"]);answer=item["answer"]
    assert not re.search(r"NaN|undefined|Infinity|방정식|미지수|이항|연립|[xy]\s*=",p+s+answer)
    assert not re.search(r"÷\s*\d+/\d+",s)
    assert item.get("answerVisual","")==""
    n=int(re.search(r"practice-(\d+)-",type_id).group(1))
    trials=0

    if n==56:
        left=int(re.search(r"가졌더니 (\d+)개가 남았다",p).group(1))
        rows=re.findall(r"(대한|민국|만세): 전체의 (\d+/\d+)보다 (\d+)개 (적게|더) 가졌다",p)
        assert [r[0] for r in rows]==["대한","민국","만세"]
        rates=[Q(r[1]) for r in rows]
        adjustments=[int(r[2])*(1 if r[3]=="더" else -1) for r in rows]
        assert sum(rates)<1 and all(0<r<1 for r in rates)
        total=Q(left+sum(adjustments))/(1-sum(rates))
        shares=[total*r+a for r,a in zip(rates,adjustments)]
        integers([total,*shares])
        assert sum(shares)+left==total
        assert number(answer.removesuffix("개"))==shares[0]
        # Independently replay every natural total up to twice the candidate.
        valid=[]
        for candidate in range(1,int(total)*2+1):
            amounts=[candidate*r+a for r,a in zip(rates,adjustments)]
            if all(v>0 and v.denominator==1 for v in amounts) and sum(amounts)+left==candidate:
                valid.append(candidate)
        trials=int(total)*2
        assert valid==[total]
        if level=="easy": assert len({r[1].split("/")[1] for r in rows})==1
        else: assert len({r.denominator for r in rates})>=2
    elif n==57:
        total=int(re.search(r"모두 (\d+)명",p).group(1))
        male_rate,female_rate=[Q(v) for v in re.findall(r"\d+/\d+",p)]
        assert 0<male_rate<1 and 0<female_rate<1
        found=[]
        for boys in range(1,total):
            girls=total-boys
            if boys*male_rate==girls*female_rate:
                found.append(boys)
                # Only boys/girls are actual counts. The statement compares
                # fractional numerical values, without selecting subgroups.
                integers([Q(boys),Q(girls)])
        trials=total-1
        assert found==[int(answer.removesuffix("명"))]
        if level=="easy": assert male_rate.numerator==female_rate.numerator==1
        else: assert male_rate.numerator>1 and female_rate.numerator>1
    elif n==58:
        rate=Q(re.search(r"전날 잰 키의 (\d+/\d+)씩",p).group(1))
        days=int(re.search(r"때부터 (\d+)일이 지난 뒤",p).group(1))
        gain=number(re.search(r"처음보다 ("+NUM+r")cm 더",p).group(1))
        start=number(answer.removesuffix("cm"))
        assert start>0 and 0<rate<1 and days>0
        # Simulate exactly days elapsed, starting at day 0, adding a fraction
        # of yesterday's height rather than a fraction of the initial height.
        height=start
        for _ in range(days): height+=height*rate
        assert height-start==gain
        # Check the solution writes exactly one daily multiplier per elapsed day.
        sequence=re.search(rf"{days}일 후의 키는 처음의 ([0-9/×]+)=",s).group(1)
        assert len(sequence.split("×"))==days
        assert all(number(v)==1+rate for v in sequence.split("×"))
        if level=="easy": assert days==2 and gain.denominator==1
        else: assert days>=3 and gain.denominator>1
    elif n==59:
        ratio1,ratio2=[Q(v) for v in re.findall(r"거리의 (\d+/\d+)",p)]
        A_to_D=number(re.search(r"가와 라 사이의 거리가 ("+NUM+r")cm",p).group(1))
        C_to_E=number(re.search(r"다와 마 사이의 거리가 ("+NUM+r")cm",p).group(1))
        BC=A_to_D/(ratio1+1+1/ratio2)
        AB=BC*ratio1;CD=BC/ratio2;DE=C_to_E-CD
        lengths=[AB,BC,CD,DE]
        assert all(v>0 for v in lengths),"Five points must remain in stated order"
        assert sum(lengths)==number(answer.removesuffix("cm"))
        svg=ET.fromstring(re.search(r"<svg\b.*?</svg>",item["prompt"],re.S).group())
        labels=list(svg.iter("text"))
        assert [e.text for e in labels]==list("가나다라마")
        positions=[Q(e.get("x")) for e in labels]
        assert positions==sorted(positions) and len(set(positions))==5
        scale=(positions[-1]-positions[0])/sum(lengths)
        for pixel_delta,centimeters in zip([b-a for a,b in zip(positions,positions[1:])],lengths):
            assert abs(pixel_delta-scale*centimeters)<=Q(1,50),"SVG segment ratios disagree with text"
        ticks=[]
        for path in svg.iter("path"):
            match=re.fullmatch(r"M([0-9.]+) 9v20",path.get("d",""))
            if match: ticks.append(Q(match.group(1)))
        assert ticks==positions
        assert all(b-a>=20 for a,b in zip(positions,positions[1:])),"Keep at least 1px between nominal 19px labels"
        if level=="easy": assert A_to_D.denominator==C_to_E.denominator==1
    elif n==60:
        before=number(re.search(r"길이가 ("+NUM+r")cm인 직사각형",p).group(1))
        multiplier=number(re.search(r"원래의 ("+NUM+r")배",p).group(1))
        after=number(re.search(r"둘레가 ("+NUM+r")cm가",p).group(1))
        width=number(answer.removesuffix("cm"))
        height=before/2-width
        assert multiplier>1 and width>0 and height>0
        assert 2*(width*multiplier+height)==after
        # With unchanged height and multiplier > 1, width is unique.
        assert width==(after-before)/2/(multiplier-1)
        if level=="easy": assert multiplier.denominator==width.denominator==1
        else: assert multiplier.denominator>1 and width.denominator>1
    elif n==61:
        first,second=map(number,re.search(r"두 수 ("+NUM+r"), ("+NUM+r")에",p).groups())
        chosen=number(answer)
        assert chosen.numerator==1 and chosen.denominator>1
        found=[]
        for denominator in range(1,chosen.denominator+1):
            first_result=first*Q(1,denominator)
            second_result=second*Q(1,denominator)
            if first_result.numerator==second_result.numerator==1:
                found.append(denominator)
        trials=chosen.denominator
        # No smaller denominator works, so there is no larger valid unit fraction.
        assert found==[chosen.denominator]
        if level=="easy": assert chosen.denominator<=20
        else: assert chosen.denominator>=30
    elif n==62:
        multiplier=number(re.search(r"^("+NUM+r")×",p).group(1))
        minimum_denominator=int(re.search(r"㉠>(\d+)",p).group(1))
        maximum_numerator=int(re.search(r"㉡<(\d+)",p).group(1))
        assert multiplier>0 and minimum_denominator>=1 and maximum_numerator>1
        # Positive natural product >= 1 gives denominator <= multiplier*numerator.
        # This bound is independent of the solution's denominator-divisor rule.
        bound=multiplier*(maximum_numerator-1)
        bound=bound.numerator//bound.denominator
        found=[]
        for denominator in range(minimum_denominator+1,bound+1):
            for numerator in range(1,maximum_numerator):
                trials+=1
                if gcd(numerator,denominator)!=1: continue
                result=multiplier*Q(numerator,denominator)
                if result.denominator==1 and result>0:
                    found.append((numerator,denominator))
        reported=[tuple(map(int,v.strip().split("/"))) for v in answer.split(",")]
        assert len(set(reported))==len(reported) and found==reported
        # The claimed intermediate lists must also be complete, not just final.
        source_numerator=multiplier.numerator;source_denominator=multiplier.denominator
        divisors=[d for d in range(minimum_denominator+1,source_numerator+1) if source_numerator%d==0]
        multiples=list(range(source_denominator,maximum_numerator,source_denominator))
        divisor_text=re.search(r"약수는 ([\d, ]+)이고",s).group(1)
        multiples_text=re.search(r"양의 배수는 ([\d, ]+)입니다",s).group(1)
        assert list(map(int,divisor_text.split(",")))==divisors
        assert list(map(int,multiples_text.split(",")))==multiples
    else: raise AssertionError(type_id)
    return check_equalities(item["solution"]),trials


def main():
    data=json.JSONDecoder().raw_decode(DATA.read_text().split("const pools = ",1)[1])[0]
    assert len(data)==7
    questions=equalities=trials=0
    for type_id,pool in data.items():
        seen=set()
        for level in ["easy","hard"]:
            assert len(pool[level])==9
            assert len({q["answer"] for q in pool[level]})==9
            for i,item in enumerate(pool[level]):
                try:
                    key=re.sub(r'\sdata-(?:source-item-id|pool-index)="[^"]*"',"",item["prompt"])
                    assert key not in seen;seen.add(key)
                    eq,tried=check_item(type_id,level,item)
                    equalities+=eq;trials+=tried;questions+=1
                except Exception as error:
                    raise AssertionError(f"{type_id}/{level}/{i}: {error}") from error
    print(json.dumps({"types":len(data),"questions":questions,"exactRationalChecks":questions,"solutionEqualities":equalities,"enumeratedCandidates":trials,"proportionalSvgChecks":18,"failures":0}))


if __name__=="__main__":
    main()
