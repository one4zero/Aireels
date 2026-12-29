"""Сырые слова Whisper → src/captions.json: сдвигает начала из тишины на реальный звук, правит написание."""
import json, re, subprocess, sys
raw = json.load(open("scripts/whisper-raw.json"))
log = subprocess.run(["ffmpeg", "-hide_banner", "-i", "public/voice.mp3", "-af", "silencedetect=-35dB:0.25", "-f", "null", "-"], capture_output=True, text=True).stderr
sil = list(zip(map(float, re.findall(r"silence_start: ([\d.]+)", log)), map(float, re.findall(r"silence_end: ([\d.]+)", log))))
fix = {"нем": "нём", "все": "всё", "Tiobi.": "TIOBE.", "Дуб.": "дуб.", "технологию": "технологию"}
out = []
for i, (w, a, b, p) in enumerate(raw):
    for s, e in sil:
        if s - 0.05 <= a < e: a = e
        if w == "а" and abs(a - 3.42) < .01: a = 3.26
    b = max(b, a + 0.1)
    out.append(dict(text=fix.get(w, w), startMs=round(a * 1000), endMs=round(b * 1000), timestampMs=round((a + b) * 500), confidence=round(p, 2)))
json.dump(out, open("src/captions.json", "w"), ensure_ascii=False, indent=1)
print(len(out)); print(" ".join(f"{c['text']}@{c['startMs']/1000:.2f}" for c in out))
