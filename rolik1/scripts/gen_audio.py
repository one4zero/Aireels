"""Синтез звука ролика: эффекты и тихий эмбиент (шум комнаты и ветер), без инструментов и мелодий.
python3 scripts/gen_audio.py  (из папки rolik1)"""
import subprocess
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfilt

SR = 48000
rng = np.random.default_rng(11)
t = lambda d: np.arange(int(d * SR)) / SR
noise = lambda d: rng.standard_normal(int(d * SR))
def flt(x, f, kind): return sosfilt(butter(2, f, kind, fs=SR, output="sos"), x)
lp = lambda x, f: flt(x, f, "low")
hp = lambda x, f: flt(x, f, "high")
bp = lambda x, a, b: flt(x, [a, b], "band")
def save(name, L, R=None, peak=0.6):
    s = np.stack([L, L if R is None else R], 1)
    n = int(0.01 * SR); s[-n:] *= np.linspace(1, 0, n)[:, None]
    wavfile.write(f"public/sfx/{name}.wav", SR, (s / np.abs(s).max() * peak * 32767).astype("int16"))
def put(x, at, y):
    i = int(at * SR); y = y[: len(x) - i]; x[i:i + len(y)] += y

# переход: шум с проходом по частоте и панораме
d = .6; p = t(d) / d; n = noise(d)
w = (bp(n, 200, 700) * (1 - p) + bp(n, 700, 2600) * p) * np.sin(np.pi * p) ** 2
save("whoosh", w * np.cos(p * np.pi / 2), w * np.sin(p * np.pi / 2))
# штамп: глухой удар по столу
d = .6; x = t(d)
save("stamp", np.sin(2*np.pi*(55*x + 5*(1-np.exp(-x*30)))) * np.exp(-x*11) + lp(noise(d), 900)*np.exp(-x*45)*1.4, peak=.8)
# глубокий мягкий удар
d = 1.6; x = t(d)
save("boom", np.sin(2*np.pi*(46*x - 5*x*x)) * np.exp(-x*3) * (1-np.exp(-x*60)) + lp(noise(d), 140)*np.exp(-x*4), peak=.75)
# щелчок
d = .09; x = t(d)
save("tick", hp(noise(d), 2200)*np.exp(-x*260) + bp(noise(d), 500, 1500)*np.exp(-x*90)*.6, peak=.5)
# мягкое появление
d = .14; x = t(d)
save("pop", bp(noise(d), 350, 1100)*np.exp(-x*38)*(1-np.exp(-x*400)), peak=.6)
# помехи телевизора
d = 1.6; x = t(d)
save("static", bp(noise(d), 900, 7000)*(.7+.3*np.sign(np.sin(2*np.pi*13*x)))*np.minimum(1, (d-x)/.25), peak=.4)
# выключение кинескопа: щелчок и спадающий треск
d = .5; x = t(d)
save("tvoff", hp(noise(d), 1800)*np.exp(-x*150)*1.5 + bp(noise(d), 2500, 6500)*np.exp(-x*12)*.5 + lp(noise(d), 220)*np.exp(-x*14)*2, peak=.6)
# барабан счётчика: щелчки замедляются
d = 1.45; y = np.zeros(int(d*SR)); a = 0
while a < d - .1:
    k = t(.03); put(y, a, hp(rng.standard_normal(len(k)), 1300)*np.exp(-k*190)); a += .03 + .12*(a/d)**3
save("roll", y, peak=.4)
# клавиатура
y = np.zeros(int(1.0*SR)); a = 0
while a < .9:
    k = t(.05); put(y, a, (bp(rng.standard_normal(len(k)), 700, 3800)*np.exp(-k*120))*rng.uniform(.5, 1)); a += rng.uniform(.06, .11)
save("keys", y, peak=.45)
# шелест листьев
d = 1.6; x = t(d); g = np.sin(np.pi*x/d)**2 * (.6+.4*np.sin(2*np.pi*5*x)**2)
save("leaves", bp(noise(d), 1500, 5500)*g, bp(noise(d), 1500, 5500)*g, peak=.35)
# бумага
d = .5; x = t(d)
save("paper", bp(noise(d), 1200, 7000)*np.sin(np.pi*x/d)*(rng.uniform(0, 1, 50).repeat(len(x)//50+1)[:len(x)]), peak=.45)
# деревянные/каменные блоки падают один за другим
y = np.zeros(int(2.2*SR))
for i in range(15):
    k = t(.12); put(y, i*.125, (bp(rng.standard_normal(len(k)), 150, 750)*np.exp(-k*50))*rng.uniform(.6, 1))
save("blocks", y, peak=.55)
# пар и налив: мягкое шипение
d = 1.4; x = t(d)
save("steam", bp(noise(d), 2500, 6000)*np.sin(np.pi*x/d)**1.5, bp(noise(d), 2500, 6000)*np.sin(np.pi*x/d)**1.5, peak=.3)

# эмбиент на весь ролик: ровный тон помещения и медленный ветер за окном
D = 54.95; x = t(D)
g = .65 + .35*np.sin(2*np.pi*x/13)*np.sin(2*np.pi*x/29+1)
env = np.minimum(1, np.minimum(x/1.0, (D-x)/1.2)).clip(0)
ch = [(lp(noise(D), 170)*1.0 + bp(noise(D), 200, 520)*.55*g + bp(noise(D), 900, 2400)*.05)*env for _ in range(2)]
save("_amb", *ch, peak=.5)
run = lambda *a: subprocess.run(["ffmpeg", "-y", "-v", "error", *a], check=True)
run("-i", "public/sfx/_amb.wav", "-af", "loudnorm=I=-36:TP=-9:LRA=7", "-ar", "48000", "-b:a", "160k", "public/ambient.mp3")
subprocess.run(["rm", "public/sfx/_amb.wav"])
# голос: тот же файл, только громче, без изменения таймингов
run("-i", "public/voice.mp3", "-af", "volume=6.5dB,alimiter=limit=0.8:level=0:latency=1", "-ar", "48000", "public/voice-mix.wav")
