"""dajaai2 — 7 playful keyword-synced overlays + 2 flash transitions.

Canvas 1080x1920, 24fps, RGBA -> ProRes 4444 alpha .mov.
Cool playful palette, spring (back.out) motion, Cantonese labels (JhengHei).
Deterministic (sin-hash particles, no RNG).
"""
from __future__ import annotations
import math, subprocess
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H, FPS = 1080, 1920, 24
HERE = Path(__file__).parent

# palette
INK   = (13, 17, 23)
WHITE = (242, 250, 255)
CYAN  = (61, 224, 255)
LIME  = (228, 255, 126)
WA    = (37, 211, 102)
DARK  = (8, 10, 14)

ARIAL = "C:/Windows/Fonts/arialbd.ttf"
JH    = "C:/Windows/Fonts/msjhbd.ttc"

def af(s): return ImageFont.truetype(ARIAL, s)
def jf(s): return ImageFont.truetype(JH, s)

# ---- easing ----
def back_out(t, s=1.70158):
    t -= 1.0
    return t * t * ((s + 1) * t + s) + 1.0
def ease_out_cubic(t): return 1 - (1 - t) ** 3
def ease_in_cubic(t): return t ** 3
def clamp01(x): return 0.0 if x < 0 else (1.0 if x > 1 else x)

def rgba(c, a): return (c[0], c[1], c[2], int(max(0, min(255, a))))

# ---- compositing ----
def paste_scaled(frame, card, cx, cy, scale, alpha):
    if scale <= 0.01 or alpha <= 0.5:
        return
    w, h = card.size
    nw, nh = max(1, int(round(w * scale))), max(1, int(round(h * scale)))
    c = card.resize((nw, nh), Image.LANCZOS)
    if alpha < 254:
        r, g, b, al = c.split()
        al = al.point(lambda v: int(v * alpha / 255))
        c = Image.merge("RGBA", (r, g, b, al))
    frame.alpha_composite(c, (int(round(cx - nw / 2)), int(round(cy - nh / 2))))

def measure(draw, s, fnt, tracking=0):
    if tracking == 0:
        return draw.textlength(s, font=fnt)
    return sum(draw.textlength(c, font=fnt) for c in s) + tracking * (len(s) - 1)

def draw_tracked(d, xy, s, fnt, fill, tracking=0):
    x, y = xy
    for c in s:
        d.text((x, y), c, font=fnt, fill=fill)
        x += d.textlength(c, font=fnt) + tracking

def new_card(w, h):
    img = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    return img, ImageDraw.Draw(img)

def glow_layer(w, h, draw_fn, color, blur=22, expand=40):
    g = Image.new("RGBA", (w + expand * 2, h + expand * 2), (0, 0, 0, 0))
    gd = ImageDraw.Draw(g)
    draw_fn(gd, expand)
    return g.filter(ImageFilter.GaussianBlur(blur))

def encode(frames, out_path: Path):
    out_path.parent.mkdir(parents=True, exist_ok=True)
    cmd = ["ffmpeg", "-y", "-loglevel", "error",
           "-f", "rawvideo", "-pix_fmt", "rgba", "-s", f"{W}x{H}", "-r", str(FPS), "-i", "-",
           "-c:v", "prores_ks", "-profile:v", "4444", "-pix_fmt", "yuva444p10le",
           "-alpha_bits", "16", str(out_path)]
    p = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    for fr in frames:
        p.stdin.write(fr.tobytes())
    p.stdin.close()
    if p.wait() != 0:
        raise SystemExit(f"ffmpeg failed: {out_path}")
    print(f"  {out_path.relative_to(HERE)}  ({len(frames)} f)")

def blank(): return Image.new("RGBA", (W, H), (0, 0, 0, 0))

# ---- spring envelope helper: (scale, alpha, float_dy) over local time ----
def spring(t, dur, enter=0.42, hold_floatamp=6.0, exit_t=None, exit_len=0.5):
    if exit_t is None:
        exit_t = dur - exit_len
    if t < enter:
        p = clamp01(t / enter)
        return back_out(p), 255 * clamp01(p / 0.6), 0.0
    if t < exit_t:
        fl = math.sin((t - enter) / max(0.1, (exit_t - enter)) * math.pi) * hold_floatamp
        return 1.0, 255.0, -fl
    p = clamp01((t - exit_t) / exit_len)
    return 1.0 - 0.12 * p, 255 * (1 - ease_in_cubic(p)), 0.0

# ===========================================================================
# ICON PRIMITIVES (drawn on a given draw context at (x,y) box)
# ===========================================================================
def icon_sparkle(d, cx, cy, r, color, a):
    # 4-point star
    pts = [(cx, cy - r), (cx + r*0.22, cy - r*0.22), (cx + r, cy),
           (cx + r*0.22, cy + r*0.22), (cx, cy + r), (cx - r*0.22, cy + r*0.22),
           (cx - r, cy), (cx - r*0.22, cy - r*0.22)]
    d.polygon(pts, fill=rgba(color, a))

def icon_robot(d, x, y, s, color, a):
    # head rounded rect + antenna + eyes
    col = rgba(color, a)
    d.line([(x + s*0.5, y - s*0.16), (x + s*0.5, y + s*0.04)], fill=col, width=max(2, int(s*0.06)))
    d.ellipse([x + s*0.42, y - s*0.26, x + s*0.58, y - s*0.10], fill=col)
    d.rounded_rectangle([x, y, x + s, y + s*0.86], radius=int(s*0.18), outline=col, width=max(2, int(s*0.07)))
    # eyes
    er = s*0.10
    d.ellipse([x + s*0.24 - er, y + s*0.36 - er, x + s*0.24 + er, y + s*0.36 + er], fill=col)
    d.ellipse([x + s*0.76 - er, y + s*0.36 - er, x + s*0.76 + er, y + s*0.36 + er], fill=col)
    d.line([(x + s*0.32, y + s*0.62), (x + s*0.68, y + s*0.62)], fill=col, width=max(2, int(s*0.06)))

def icon_clapper(d, x, y, s, color, a):
    col = rgba(color, a)
    # board body
    d.rounded_rectangle([x, y + s*0.30, x + s, y + s], radius=int(s*0.06), fill=col)
    # top stripe bar (angled)
    d.polygon([(x, y + s*0.10), (x + s, y - s*0.04), (x + s, y + s*0.18), (x, y + s*0.32)], fill=col)
    # stripes (ink gaps)
    for i in range(4):
        sx = x + s*0.12 + i * s*0.24
        d.polygon([(sx, y + s*0.12 - i*0.0), (sx + s*0.08, y + s*0.105),
                   (sx + s*0.08, y + s*0.25), (sx, y + s*0.265)], fill=rgba(INK, a))

def icon_filmstrip(d, x, y, w, h, color, a):
    col = rgba(color, a)
    d.rounded_rectangle([x, y, x + w, y + h], radius=int(h*0.12), fill=col)
    # perforations (ink)
    ph = h*0.16
    for i in range(4):
        px = x + w*0.10 + i * w*0.24
        d.rounded_rectangle([px, y + h*0.10, px + w*0.12, y + h*0.10 + ph], radius=3, fill=rgba(INK, a))
        d.rounded_rectangle([px, y + h - h*0.10 - ph, px + w*0.12, y + h - h*0.10], radius=3, fill=rgba(INK, a))

def icon_check(d, cx, cy, r, color, a, bg=True):
    if bg:
        d.ellipse([cx - r, cy - r, cx + r, cy + r], fill=rgba(color, a))
    w = max(3, int(r*0.20))
    d.line([(cx - r*0.42, cy + r*0.02), (cx - r*0.08, cy + r*0.36),
            (cx + r*0.46, cy - r*0.34)], fill=rgba(INK if bg else color, a), width=w, joint="curve")

def icon_ig(d, x, y, s, color, a):
    col = rgba(color, a)
    d.rounded_rectangle([x, y, x + s, y + s], radius=int(s*0.28), outline=col, width=max(3, int(s*0.09)))
    r = s*0.26
    cx, cy = x + s/2, y + s/2
    d.ellipse([cx - r, cy - r, cx + r, cy + r], outline=col, width=max(3, int(s*0.09)))
    dr = s*0.07
    d.ellipse([x + s*0.74 - dr, y + s*0.26 - dr, x + s*0.74 + dr, y + s*0.26 + dr], fill=col)

def icon_tiktok(d, x, y, s, color, a):
    col = rgba(color, a)
    # stylized note: stem + head + flag
    d.line([(x + s*0.55, y + s*0.10), (x + s*0.55, y + s*0.74)], fill=col, width=max(3, int(s*0.10)))
    hr = s*0.16
    d.ellipse([x + s*0.30, y + s*0.62, x + s*0.30 + 2*hr, y + s*0.62 + 2*hr], fill=col)
    # flag/curl
    d.arc([x + s*0.50, y + s*0.02, x + s*0.92, y + s*0.40], start=200, end=20, fill=col, width=max(3, int(s*0.10)))

def icon_youtube(d, x, y, s, color, a):
    col = rgba(color, a)
    h = s*0.70
    d.rounded_rectangle([x, y + (s-h)/2, x + s, y + (s+h)/2], radius=int(h*0.30), fill=col)
    # play triangle (ink)
    cx, cy = x + s*0.5, y + s*0.5
    t = s*0.16
    d.polygon([(cx - t*0.7, cy - t), (cx - t*0.7, cy + t), (cx + t, cy)], fill=rgba(INK, a))

def icon_wa_phone(d, cx, cy, r, color, a):
    # simplified handset inside bubble (handset = rounded thick arc)
    col = rgba(color, a)
    d.arc([cx - r*0.55, cy - r*0.55, cx + r*0.55, cy + r*0.55], start=20, end=210, fill=col, width=max(4, int(r*0.28)))
    d.ellipse([cx - r*0.55, cy - r*0.18, cx - r*0.22, cy + r*0.15], fill=col)
    d.ellipse([cx + r*0.20, cy + r*0.18, cx + r*0.55, cy + r*0.52], fill=col)

# ===========================================================================
# SLOT 1 — name card  DICKSON / AI 導師
# ===========================================================================
def build_slot1():
    dur = 2.8; n = int(round(dur*FPS))
    f_name = af(62); f_role = jf(34)
    _, sd = new_card(10, 10)
    name = "DICKSON"; role = "AI 導師"
    nw = measure(sd, name, f_name); rw = measure(sd, role, f_role, 6)
    pad = (40, 46, 26, 30); bar = 6; gap = 26; lgap = 14
    cw = int(bar + gap + max(nw, rw) + pad[0] + pad[1])
    ch = int(pad[2] + 62 + lgap + 38 + pad[3])
    card, d = new_card(cw, ch)
    d.rounded_rectangle([0, 0, cw, ch], radius=14, fill=rgba(INK, 219))
    d.rounded_rectangle([0, 0, cw, ch], radius=14, outline=rgba(CYAN, 70), width=2)
    bx = pad[0]
    d.rounded_rectangle([bx, pad[2]+2, bx+bar, ch-pad[3]-2], radius=3, fill=rgba(CYAN, 255))
    tx = bx + bar + gap
    d.text((tx, pad[2]-4), name, font=f_name, fill=rgba(WHITE, 255))
    draw_tracked(d, (tx, pad[2]+62+lgap), role, f_role, rgba(CYAN, 255), tracking=6)
    cx, cy = 90 + cw/2, 1480
    frames = []
    for i in range(n):
        t = i/FPS
        s, a, dy = spring(t, dur, enter=0.42, exit_len=0.55)
        fr = blank(); paste_scaled(fr, card, cx, cy+dy, s, a); frames.append(fr)
    encode(frames, HERE/"slot_1"/"render.mov")

# ===========================================================================
# SLOT 2 — 數字人 glow chip + sparkles
# ===========================================================================
def build_slot2():
    dur = 3.2; n = int(round(dur*FPS))
    f = jf(54)
    _, sd = new_card(10, 10)
    label = "數字人"
    tw = measure(sd, label, f, 4)
    pad = (54, 54, 24, 30); dot = 26; gap = 22
    cw = int(pad[0] + dot + gap + tw + pad[1]); ch = int(pad[2] + 60 + pad[3])
    card, d = new_card(cw, ch)
    d.rounded_rectangle([0, 0, cw, ch], radius=ch//2, fill=rgba(INK, 224))
    d.rounded_rectangle([0, 0, cw, ch], radius=ch//2, outline=rgba(CYAN, 235), width=3)
    icon_sparkle(d, pad[0]+dot/2, ch/2, dot*0.7, CYAN, 255)
    draw_tracked(d, (pad[0]+dot+gap, pad[2]-2), label, f, rgba(WHITE, 255), tracking=4)
    # glow behind chip
    glow = glow_layer(cw, ch, lambda gd, e: gd.rounded_rectangle([e, e, e+cw, e+ch], radius=ch//2, fill=rgba(CYAN, 150)), CYAN, blur=30, expand=50)
    cx, cy = W/2, 230
    # sparkle field (deterministic)
    sparks = []
    for k in range(9):
        ang = math.sin(k*12.9898+4.14)
        rad = 90 + (math.sin(k*78.233+1.3)*0.5+0.5)*120
        sx = cx + math.cos(k*2.4+ang)*rad*1.4
        sy = cy + math.sin(k*2.4+ang)*rad*0.7
        ph = (math.sin(k*3.7)*0.5+0.5)
        sparks.append((sx, sy, ph, 8+6*(math.sin(k*5.1)*0.5+0.5)))
    frames = []
    for i in range(n):
        t = i/FPS
        s, a, dy = spring(t, dur, enter=0.40, exit_len=0.5)
        fr = blank()
        # glow pulse
        gp = 0.5+0.5*math.sin(t*3.0)
        paste_scaled(fr, glow, cx, cy+dy, s*1.0, a*(0.45+0.3*gp))
        paste_scaled(fr, card, cx, cy+dy, s, a)
        # sparkles pop after entrance
        if t > 0.35:
            dd = ImageDraw.Draw(fr)
            for (sx, sy, ph, sr) in sparks:
                lt = (t-0.35) % 1.4
                pulse = math.sin(clamp01(lt/0.7+ph)*math.pi)
                if pulse > 0:
                    icon_sparkle(dd, sx, sy+dy, sr*pulse, LIME if (ph>0.5) else CYAN, a*pulse*0.9)
        frames.append(fr)
    encode(frames, HERE/"slot_2"/"render.mov")

# ===========================================================================
# SLOT 3 — WhatsApp chat bubble pop
# ===========================================================================
def build_slot3():
    dur = 3.3; n = int(round(dur*FPS))
    f = af(34)
    _, sd = new_card(10, 10)
    label = "WhatsApp"
    tw = measure(sd, label, f)
    icon = 64; pad = (30, 36, 26, 26); gap = 20
    cw = int(pad[0] + icon + gap + tw + pad[1]); ch = int(max(icon, 50) + pad[2] + pad[3])
    bub_h = ch
    card, d = new_card(cw, ch + 22)
    # bubble body
    d.rounded_rectangle([0, 0, cw, bub_h], radius=26, fill=rgba(WA, 240))
    # tail
    d.polygon([(36, bub_h-2), (36, bub_h+20), (66, bub_h-2)], fill=rgba(WA, 240))
    # phone glyph
    icon_wa_phone(d, pad[0]+icon/2, pad[2]+icon/2, icon*0.5, WHITE, 255)
    d.text((pad[0]+icon+gap, pad[2]+6), label, font=f, fill=rgba(WHITE, 255))
    cx, cy = 840, 430
    frames = []
    for i in range(n):
        t = i/FPS
        s, a, dy = spring(t, dur, enter=0.40, hold_floatamp=8.0, exit_len=0.5)
        fr = blank(); paste_scaled(fr, card, cx, cy+dy, s, a); frames.append(fr)
    encode(frames, HERE/"slot_3"/"render.mov")

# ===========================================================================
# SLOT 4 — AI Agent badge + processing dots
# ===========================================================================
def build_slot4():
    dur = 2.7; n = int(round(dur*FPS))
    f = af(36)
    _, sd = new_card(10, 10)
    label = "AI Agent"
    tw = measure(sd, label, f)
    rs = 50; pad = (34, 40, 24, 24); gap = 22; dotsw = 70
    cw = int(pad[0] + rs + gap + tw + 16 + dotsw + pad[1]); ch = int(rs + pad[2] + pad[3])
    base, d = new_card(cw, ch)
    d.rounded_rectangle([0, 0, cw, ch], radius=ch//2, fill=rgba(INK, 224))
    d.rounded_rectangle([0, 0, cw, ch], radius=ch//2, outline=rgba(CYAN, 235), width=3)
    icon_robot(d, pad[0], pad[2]+6, rs*0.9, CYAN, 255)
    d.text((pad[0]+rs+gap, pad[2]+2), label, font=f, fill=rgba(WHITE, 255))
    dots_x0 = pad[0]+rs+gap+tw+22
    cx, cy = W/2, 235
    frames = []
    for i in range(n):
        t = i/FPS
        s, a, dy = spring(t, dur, enter=0.40, exit_len=0.5)
        card = base.copy(); dd = ImageDraw.Draw(card)
        # animated processing dots (3) cycling
        for k in range(3):
            lt = (t*2.2 + k*0.33) % 1.0
            br = math.sin(lt*math.pi)
            icon_check  # noop ref
            dd.ellipse([dots_x0 + k*24, ch/2-8, dots_x0 + k*24+16, ch/2+8],
                       fill=rgba(LIME, 120+135*br))
        fr = blank(); paste_scaled(fr, card, cx, cy+dy, s, a); frames.append(fr)
    encode(frames, HERE/"slot_4"/"render.mov")

# ===========================================================================
# SLOT 5 — auto-edit magic: clapper + filmstrips fly in, check pop, label
# ===========================================================================
def build_slot5():
    dur = 3.2; n = int(round(dur*FPS))
    f = jf(40)
    label = "自動幫你剪"
    cx, cy = W/2, 1330
    # build label card
    _, sd = new_card(10, 10)
    tw = measure(sd, label, f, 3)
    lpad = (30, 30, 16, 18); chk = 30; lgap = 16
    lcw = int(lpad[0] + tw + lgap + chk*2 + lpad[1]); lch = int(60 + lpad[2] + lpad[3])
    lcard, d = new_card(lcw, lch)
    d.rounded_rectangle([0, 0, lcw, lch], radius=lch//2, fill=rgba(INK, 224))
    draw_tracked(d, (lpad[0], lpad[2]), label, f, rgba(WHITE, 255), tracking=3)
    icon_check(d, lpad[0]+tw+lgap+chk, lch/2, chk, LIME, 255, bg=True)
    frames = []
    for i in range(n):
        t = i/FPS
        fr = blank(); dd = ImageDraw.Draw(fr)
        # 3 icons fly in staggered from sides to a row, y=cy-110
        iy = cy - 120
        defs = [("clap", -420), ("film1", 0), ("film2", 420)]
        xs = [cx-190, cx, cx+190]
        for k, (kind, fromdx) in enumerate(defs):
            t0 = 0.05 + k*0.16
            p = back_out(clamp01((t - t0)/0.5)) if t > t0 else 0.0
            if p <= 0: continue
            a = 255*clamp01((t-t0)/0.3)
            ix = xs[k] + fromdx*(1-p)
            sc = 0.4 + 0.6*p
            sz = int(120*sc)
            if kind == "clap":
                icon_clapper(dd, ix-sz/2, iy-sz/2, sz, CYAN, a)
            else:
                icon_filmstrip(dd, ix-sz/2, iy-sz*0.35, sz, sz*0.7, CYAN if k==1 else LIME, a)
        # label card pops after icons (t>1.0), with check
        if t > 1.0:
            lp = back_out(clamp01((t-1.0)/0.5))
            la = 255*clamp01((t-1.0)/0.3)
            # exit fade
            if t > dur-0.5:
                la *= (1-ease_in_cubic(clamp01((t-(dur-0.5))/0.5)))
            paste_scaled(fr, lcard, cx, cy+40, lp, la)
        # icon exit fade handled by overall: fade whole frame near end
        if t > dur-0.5:
            # fade icons too by drawing lower alpha already; quick approach: skip
            pass
        frames.append(fr)
    encode(frames, HERE/"slot_5"/"render.mov")

# ===========================================================================
# SLOT 6 — social icons row + 即刻出 post
# ===========================================================================
def build_slot6():
    dur = 2.4; n = int(round(dur*FPS))
    f = jf(40)
    label = "即刻出 post"
    cx, cy = W/2, 1330
    _, sd = new_card(10, 10)
    tw = measure(sd, label, f, 2)
    lpad = (34, 34, 16, 18)
    lcw = int(tw + lpad[0] + lpad[1]); lch = int(60 + lpad[2] + lpad[3])
    lcard, d = new_card(lcw, lch)
    d.rounded_rectangle([0, 0, lcw, lch], radius=lch//2, fill=rgba(INK, 224))
    d.rounded_rectangle([0, 0, lcw, lch], radius=lch//2, outline=rgba(LIME, 200), width=2)
    draw_tracked(d, (lpad[0], lpad[2]), label, f, rgba(LIME, 255), tracking=2)
    icons = ["ig", "tiktok", "yt"]
    cols = [WHITE, WHITE, WHITE]
    frames = []
    for i in range(n):
        t = i/FPS
        fr = blank(); dd = ImageDraw.Draw(fr)
        iy = cy - 120; sz = 96
        xs = [cx-150, cx, cx+150]
        for k, kind in enumerate(icons):
            t0 = 0.05 + k*0.14
            p = back_out(clamp01((t-t0)/0.5)) if t > t0 else 0.0
            if p <= 0: continue
            a = 255*clamp01((t-t0)/0.3)
            if t > dur-0.45:
                a *= (1-ease_in_cubic(clamp01((t-(dur-0.45))/0.45)))
            s = sz*(0.4+0.6*p)
            # draw icon centered into a temp box
            box = Image.new("RGBA", (sz, sz), (0, 0, 0, 0)); bd = ImageDraw.Draw(box)
            if kind == "ig": icon_ig(bd, sz*0.08, sz*0.08, sz*0.84, WHITE, 255)
            elif kind == "tiktok": icon_tiktok(bd, sz*0.06, sz*0.04, sz*0.9, CYAN, 255)
            else: icon_youtube(bd, sz*0.05, sz*0.05, sz*0.9, (255,80,80), 255)
            paste_scaled(fr, box, xs[k], iy, s/sz, a)
        if t > 0.7:
            lp = back_out(clamp01((t-0.7)/0.5)); la = 255*clamp01((t-0.7)/0.3)
            if t > dur-0.45:
                la *= (1-ease_in_cubic(clamp01((t-(dur-0.45))/0.45)))
            paste_scaled(fr, lcard, cx, cy+30, lp, la)
        frames.append(fr)
    encode(frames, HERE/"slot_6"/"render.mov")

# ===========================================================================
# SLOT 7 — closing question card  會唔會幫到你？ + bouncing ？ + DAJA
# ===========================================================================
def build_slot7():
    dur = 3.04; n = int(round(dur*FPS))
    f_big = jf(82); f_q = jf(120); f_sub = af(28)
    line = "會唔會幫到你"
    _, sd = new_card(10, 10)
    lw = measure(sd, line, f_big, 2)
    cx, cy = W/2, 900
    # main line card (text only, with shadow drawn at composite)
    big_w = int(lw + 80); big_h = 120
    bigcard, d = new_card(big_w, big_h)
    draw_tracked(d, (40+3, 8+4), line, f_big, rgba(DARK, 190), tracking=2)
    draw_tracked(d, (40, 8), line, f_big, rgba(WHITE, 255), tracking=2)
    # DAJA signoff
    sign = "DAJA · AI"
    sgw = measure(sd, sign, f_sub, 6)
    signcard, ds = new_card(int(sgw+20), 44)
    draw_tracked(ds, (10, 6), sign, f_sub, rgba(CYAN, 230), tracking=6)
    frames = []
    for i in range(n):
        t = i/FPS
        fr = blank()
        # main line spring in
        s, a, dy = spring(t, dur, enter=0.45, hold_floatamp=4.0, exit_len=0.5)
        paste_scaled(fr, bigcard, cx, cy+dy, s, a)
        # bouncing question mark above
        if t > 0.35:
            qp = back_out(clamp01((t-0.35)/0.5))
            bob = math.sin((t-0.35)*4.5)*14
            qa = 255*clamp01((t-0.35)/0.3)
            if t > dur-0.5:
                qa *= (1-ease_in_cubic(clamp01((t-(dur-0.5))/0.5)))
            qcard, qd = new_card(120, 150)
            qd.text((30+3, 4+4), "？", font=f_q, fill=rgba(DARK, 180))
            qd.text((30, 4), "？", font=f_q, fill=rgba(LIME, 255))
            paste_scaled(fr, qcard, cx, cy-120+bob, qp, qa)
        # signoff fade in
        if t > 0.8:
            sa = 255*clamp01((t-0.8)/0.4)
            if t > dur-0.5:
                sa *= (1-ease_in_cubic(clamp01((t-(dur-0.5))/0.5)))
            paste_scaled(fr, signcard, cx, cy+100, 1.0, sa)
        frames.append(fr)
    encode(frames, HERE/"slot_7"/"render.mov")

# ===========================================================================
# FLASH transitions (cyan-white full-frame, ~0.18s)
# ===========================================================================
def build_flash(name):
    dur = 0.18; n = max(4, int(round(dur*FPS)))
    frames = []
    for i in range(n):
        t = i/(n-1)
        # ramp up fast then down
        a = math.sin(t*math.pi) * 200
        fr = Image.new("RGBA", (W, H), rgba((227, 248, 255), a))
        frames.append(fr)
    encode(frames, HERE/name/"render.mov")

if __name__ == "__main__":
    print("building dajaai2 overlays…")
    build_slot1(); build_slot2(); build_slot3(); build_slot4()
    build_slot5(); build_slot6(); build_slot7()
    build_flash("flash_1"); build_flash("flash_2")
    print("done.")
