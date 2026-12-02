#!/usr/bin/env python3
"""Independent checks of the rendered job15 group C questions.

Only the shipped prompt, answer, solution and SVG are read. No constructor,
authoring case array or formula helper is imported from the build script.
"""
from fractions import Fraction
from html import unescape
from math import gcd
from pathlib import Path
import json
import re
import sys


NUMBER = r"\d+(?:\s+\d+/\d+|/\d+)?(?:\.\d+)?"
PREFIX = "5-2-u2-practice-"
SUFFIXES = [
    "56-marbles-similar", "57-equal-fractions-similar", "58-growth-similar",
    "59-segment-similar", "60-perimeter-change-similar",
    "61-unit-fraction-similar", "62-coprime-fractions-similar",
]


def plain(value):
    return re.sub(r"\s+", " ", unescape(re.sub(r"<[^>]*>", "", value))).strip()


def number(value):
    parts = value.strip().split()
    return Fraction(parts[0]) if len(parts) == 1 else Fraction(parts[0]) + Fraction(parts[1])


def group(pattern, text):
    match = re.search(pattern, text)
    assert match, f"missing prompt data: {pattern!r} in {text!r}"
    return match.group(1)


def check_marbles(question):
    text = plain(question["prompt"])
    left = int(group(r"가졌더니 (\d+)개가 남았다", text))
    conditions = re.findall(r"전체의 (\d+/\d+)보다 (\d+)개 (적게|더) 가졌다", text)
    assert len(conditions) == 3
    shares = [Fraction(f) for f, _, _ in conditions]
    offsets = [int(n) * (-1 if direction == "적게" else 1) for _, n, direction in conditions]
    assert 0 < sum(shares) < 1
    # Count whole marbles directly. Since the remaining fraction is strictly
    # positive, remaining marbles increase strictly with the original total;
    # a solution in this search is therefore the only positive solution.
    found = []
    for total in range(1, 10001):
        if any(total * f.numerator % f.denominator for f in shares):
            continue
        held = [total * f.numerator // f.denominator + offset for f, offset in zip(shares, offsets)]
        if min(held) > 0 and total - sum(held) == left:
            found.append((total, held))
    assert len(found) == 1, found
    assert question["answer"] == f"{found[0][1][0]}개"


def check_students(question):
    text = plain(question["prompt"])
    total = int(group(r"모두 (\d+)명", text))
    male = Fraction(group(r"남학생 수의 (\d+/\d+)", text))
    female = Fraction(group(r"여학생 수의 (\d+/\d+)", text))
    candidates = [boys for boys in range(1, total) if boys * male == (total - boys) * female]
    assert len(candidates) == 1
    assert question["answer"] == f"{candidates[0]}명"


def check_growth(question):
    text = plain(question["prompt"])
    daily = Fraction(group(r"전날 잰 키의 (1/\d+)씩", text))
    days = int(group(r"때부터 (\d+)일", text))
    increase = number(group(rf"처음보다 ({NUMBER})cm 더", text))
    initial = number(question["answer"].removesuffix("cm"))
    height = initial
    for _ in range(days):
        height += height * daily
    assert height - initial == increase, (height, initial, increase)
    assert initial > 0 and days >= 2
    # Explicitly establish the reverse problem has a unique positive answer.
    unit_height = Fraction(1)
    for _ in range(days):
        unit_height += unit_height * daily
    assert increase / (unit_height - 1) == initial


def check_segments(question):
    text = plain(question["prompt"])
    first = Fraction(group(r"나와 다 사이 거리의 (\d+/\d+)이고", text))
    second = Fraction(group(r"다와 라 사이 거리의 (\d+/\d+)입니다", text))
    first_three = number(group(rf"가와 라 사이의 거리가 ({NUMBER})cm", text))
    last_two = number(group(rf"다와 마 사이의 거리가 ({NUMBER})cm", text))
    middle = first_three / (first + 1 + 1 / second)
    lengths = [middle * first, middle, middle / second, last_two - middle / second]
    assert min(lengths) > 0
    assert number(question["answer"].removesuffix("cm")) == sum(lengths)
    xs = [float(x) for x in re.findall(r'<path d="M([\d.]+) 9v20"', question["prompt"])]
    assert len(xs) == 5 and xs[0] == 40 and xs[-1] == 420
    assert all(a < b for a, b in zip(xs, xs[1:]))
    visual = [b - a for a, b in zip(xs, xs[1:])]
    for length, drawn in zip(lengths, visual):
        assert abs(float(length / sum(lengths)) - drawn / 380) < 0.00006
    assert abs(visual[0] / visual[1] - float(first)) < 0.001
    assert abs(visual[1] / visual[2] - float(second)) < 0.001


def check_perimeter(question):
    text = plain(question["prompt"])
    old = number(group(rf"둘레의 길이가 ({NUMBER})cm", text))
    multiple = number(group(rf"원래의 ({NUMBER})배", text))
    new = number(group(rf"둘레가 ({NUMBER})cm가", text))
    width = number(question["answer"].removesuffix("cm"))
    height = old / 2 - width
    assert width > 0 and height > 0 and multiple > 1
    assert 2 * (width * multiple + height) == new
    assert (new - old) / (2 * (multiple - 1)) == width


def check_unit_fraction(question):
    text = plain(question["prompt"])
    match = re.search(rf"두 수 ({NUMBER}), ({NUMBER})에", text)
    assert match
    first, second = number(match[1]), number(match[2])
    candidates = []
    # Product of the two reduced numerators always supplies a sufficient upper
    # bound. Test reduced multiplication results rather than the LCM formula.
    for denominator in range(1, first.numerator * second.numerator + 1):
        if (first / denominator).numerator == (second / denominator).numerator == 1:
            candidates.append(denominator)
    assert candidates
    assert Fraction(question["answer"]) == Fraction(1, min(candidates))


def check_coprime(question):
    text = plain(question["prompt"])
    coefficient = number(group(rf"^({NUMBER})×", text))
    lower = int(group(r"㉠>(\d+)", text))
    upper = int(group(r"㉡<(\d+)", text))
    expected = []
    # This bound uses only that a positive natural product is at least one.
    # Enumerate all reduced fractions within the prompt's strict bounds.
    last_denominator = int(coefficient * (upper - 1))
    for denominator in range(lower + 1, last_denominator + 1):
        for numerator in range(1, upper):
            if gcd(numerator, denominator) == 1 and (coefficient * Fraction(numerator, denominator)).denominator == 1:
                expected.append(f"{numerator}/{denominator}")
    assert expected
    assert question["answer"] == ", ".join(expected), (question["answer"], expected)


CHECKERS = [check_marbles, check_students, check_growth, check_segments, check_perimeter, check_unit_fraction, check_coprime]


def main():
    data_file = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).with_name("source-difficulty-job15-completion-c.js")
    source = data_file.read_text()
    match = re.search(r"const pools = (\{.*?\});\n  const target", source, re.S)
    assert match, "static pool data missing"
    pools = json.loads(match[1])
    assert set(pools) == {PREFIX + suffix for suffix in SUFFIXES}
    checked = 0
    for suffix, checker in zip(SUFFIXES, CHECKERS):
        identifier = PREFIX + suffix
        all_prompts = []
        for level in ("easy", "hard"):
            questions = pools[identifier][level]
            assert len(questions) == 9
            assert len({q["answer"] for q in questions}) == 9
            for index, question in enumerate(questions):
                try:
                    checker(question)
                    assert f'data-source-item-id="{identifier}"' in question["prompt"]
                    assert f'data-pool-index="{index}"' in question["prompt"]
                    assert f'data-source-answer="{identifier}"' in question["solution"]
                    solution_text = plain(question["solution"])
                    assert question["answer"] in solution_text
                    assert not re.search(r"\b[xyz]\b|1/n|÷\s*\d+/\d+", solution_text)
                except AssertionError as error:
                    raise AssertionError(f"{identifier}/{level}/{index}: {error}") from error
                without_svg = re.sub(r"<svg\b.*?</svg>", "", question["prompt"], flags=re.S)
                all_prompts.append(re.sub(r"\s", "", plain(without_svg)))
                checked += 1
        assert len(set(all_prompts)) == 18, identifier
    print(json.dumps({"status": "pass", "types": len(pools), "questions": checked, "independentMath": checked, "svgGeometry": 18, "duplicatePrompts": 0, "repeatedAnswersWithinLevel": 0, "fractionDivisionInSolutions": 0}, ensure_ascii=False, indent=2))


if __name__ == "__main__":
    main()
