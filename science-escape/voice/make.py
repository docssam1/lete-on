#!/usr/bin/env python3
"""과학방탈출 주인공 목소리(깨끗한 녹음) 만들기 — OmniVoice 복제. GitHub 러너(omnivoice-science-escape.yml)에서 조각으로 나눠 돈다.
참조 = 수의 마법 누미의 소개 문장(number-escape/voice/ref.mp3, 글이 정확). 만든 소리를 받아 적어 원문과 견준다.
로봇 느낌은 여기서 넣지 않는다: 깨끗한 녹음을 받아 voice/robot.sh 로 입힌다(세기를 바꿔도 다시 녹음할 필요가 없다)."""
import json, os, sys, time
HERE = os.path.dirname(os.path.abspath(__file__)); sys.path.insert(0, os.path.join(HERE, "../../scripts"))
import importlib.util
spec = importlib.util.spec_from_file_location("dv", os.path.join(HERE, "../../scripts/omnivoice-docssam.py")); dv = importlib.util.module_from_spec(spec); spec.loader.exec_module(dv)
REF = "수학 마법 나라에 오신 걸 환영합니다. 이곳에서 아이들은 수를 마법처럼 다루는 법을 배웁니다."
# 안쌤 목소리(who = sam)의 본: 안쌤 화학대회 화면에 이미 쓰고 있는, 안쌤의 허락을 받은 합성 음성 한 줄(원장 2026-12-23 「안쌤 말하자」)
REF_SAM = "자, 표를 어디부터 볼까? 농도가 한 가지만 바뀐 실험을 찾는 거야. 그래야 뭐 때문에 속도가 달라졌는지 알 수 있겠지?"
k, n = map(int, sys.argv[1].split("/")); out = "part"; os.makedirs(out, exist_ok=True)
old = os.path.join(HERE, "raw", "report.json"); old = json.load(open(old, encoding="utf-8")) if os.path.exists(old) else {}
# 이미 녹음한 대사(글이 같은 것)는 건너뛴다
todo = [x for x in json.load(open(os.path.join(HERE, "lines.json"), encoding="utf-8")) if old.get(x["id"], {}).get("say") != x["say"] or old[x["id"]].get("who", "robot") != x.get("who", "robot")][k::n]
if not todo: print("만들 것 없음"); sys.exit(0)
import torch
from omnivoice import OmniVoice
model = OmniVoice.from_pretrained("k2-fsa/OmniVoice", device_map="cpu", dtype=torch.float32); model.load_asr_model(model_name="openai/whisper-large-v3-turbo", device="cpu")
prompts = {}; rep = {}
def voice(who):
    if who not in prompts: dv.write_wav(who + ".wav", dv.read_wav(os.path.join(HERE, "ref-sam.mp3" if who == "sam" else "../../number-escape/voice/ref.mp3"))); prompts[who] = model.create_voice_clone_prompt(ref_audio=who + ".wav", ref_text=REF_SAM if who == "sam" else REF)
    return prompts[who]
for x in todo:
    say, best, dur, exp = x["say"], None, None, dv.expected(x["say"]); t = time.time()
    for _ in range(4):
        y = model.generate(text=say, language="ko", voice_clone_prompt=voice(x.get("who", "robot")), duration=dur)[0].reshape(-1)
        if len(y) / dv.SR > exp * 1.35 + 0.4: dur = round(exp * 1.12, 2)
        hyp = model._asr_pipe({"raw": y.astype("float32"), "sampling_rate": dv.SR}, generate_kwargs={"language": "korean"})["text"].strip(); c = dv.cer(say, hyp)
        if best is None or c < best[0]: best = (c, hyp, y)
        if c <= 0.03: break
    c, hyp, y = best; wav = f"{x['id']}.wav"; dv.write_wav(wav, y); dv.to_mp3(wav, os.path.join(out, x["id"] + ".mp3")); rep[x["id"]] = {"say": say, "who": x.get("who", "robot"), "asr": hyp, "cer": round(c, 3), "sec": round(len(y) / dv.SR, 2)}
    print(x["id"], round(c, 3), f"{time.time() - t:.0f}초", hyp, flush=True); json.dump(rep, open(f"{out}/report-{k}.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
