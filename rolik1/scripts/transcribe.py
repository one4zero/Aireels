"""Whisper: слова с таймкодами → src/captions.json (формат Caption из @remotion/captions).
python3 scripts/transcribe.py  (из папки rolik1)"""
import json, re, subprocess
import numpy as np
from faster_whisper import WhisperModel

pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", "public/voice.mp3", "-f", "f32le", "-ac", "1", "-ar", "16000", "-"], capture_output=True, check=True).stdout
segs, _ = WhisperModel("medium", device="cpu", compute_type="int8").transcribe(np.frombuffer(pcm, np.float32), word_timestamps=True, beam_size=5, language="ru")
words = [(w.word.strip(), w.start, w.end, w.probability) for s in segs for w in s.words]
json.dump([list(w) for w in words], open("scripts/whisper-raw.json", "w"), ensure_ascii=False)
