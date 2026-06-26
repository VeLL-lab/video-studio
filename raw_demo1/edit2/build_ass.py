"""Hand-authored written-Cantonese (粵文) subtitles for dajaai2.

Scribe gave standard-written Chinese; here we author colloquial Traditional
Cantonese with timings pulled from the transcript word boundaries, mapped to
the output timeline via the EDL segment offsets. JhengHei Bold, soft fades,
keyword colour-pops. Intro + closing suppressed (overlay cards carry them).
"""
from __future__ import annotations
from pathlib import Path

HERE = Path(__file__).parent
OUT = HERE / "master.ass"

# colours (ASS = &HAABBGGRR, AA=00 opaque)
WHITE = r"{\c&H00FFFAF2&}"   # #F2FAFF
CYAN  = r"{\c&H00FFE03D&}"   # #3DE0FF
LIME  = r"{\c&H007EFFE4&}"   # #E4FF7E
FADE  = r"{\fad(140,90)}"

def C(*segs):
    """segs: list of (text, color_tag_or_None). Returns ASS line body, reset to white."""
    out = []
    for text, col in segs:
        if col:
            out.append(col + text + WHITE)
        else:
            out.append(text)
    return "".join(out)

# cues: (out_start, out_end, body)  — output-timeline seconds
# (intro 0–2.5 and closing 30.24+ suppressed; overlay cards carry them)
CUES = [
    (2.58, 4.55,  C(("今日想同大家分享一下", None))),
    (4.62, 7.50,  C(("就係關於", None), ("數字人", CYAN), ("點樣整", None))),
    (8.14, 9.42,  C(("如果有機會有一日", None))),
    (9.48, 10.92, C(("你可以喺 ", None), ("WhatsApp", CYAN), (" 嗰度", None))),
    (11.68, 13.72, C(("就將你今日所講嘅", None))),
    (13.78, 15.02, C(("內容同對白", None))),
    (15.06, 17.04, C(("發畀一個 ", None), ("AI Agent", CYAN))),
    (17.10, 18.54, C(("轉個頭，佢會幫你", None))),
    (18.58, 19.92, C(("整好你嘅數字人", None))),
    (20.10, 21.74, C(("而且幫你整好", None))),
    (21.80, 23.30, C(("成條視頻嘅", None), ("剪接", LIME))),
    (24.08, 26.04, C(("你即刻收返嚟嘅內容", None))),
    (26.10, 27.74, C(("已經可以直接上傳到", None))),
    (27.80, 29.96, C(("你嘅", None), ("社交媒體", CYAN), ("平台當中", None))),
]

HEADER = """[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2
ScaledBorderAndShadow: yes

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Default,Microsoft JhengHei,56,&H00FFFAF2,&H00FFFAF2,&H00000000,&H64000000,1,0,0,0,100,100,0,0,1,4,1,2,90,90,290,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""

def ts(s):
    cs = int(round(s * 100))
    h, rem = divmod(cs, 360000); m, rem = divmod(rem, 6000); sec, c = divmod(rem, 100)
    return f"{h:d}:{m:02d}:{sec:02d}.{c:02d}"

lines = [HEADER]
for s, e, body in CUES:
    lines.append(f"Dialogue: 0,{ts(s)},{ts(e)},Default,,0,0,0,,{FADE}{body}")
OUT.write_text("\n".join(lines) + "\n", encoding="utf-8")
print(f"wrote {OUT.name}: {len(CUES)} cues")
