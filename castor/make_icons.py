"""Значки LingvoCastor: значки ЛингвоБобрика с плашкой «ES», чтобы различать приложения на экране."""
import os
from PIL import Image, ImageDraw, ImageFont
here = os.path.dirname(os.path.abspath(__file__))
for name in ['icon-192.png', 'icon-512.png', 'icon-512-maskable.png', 'apple-touch-icon.png']:
    im = Image.open(os.path.join(here, '..', 'icons', name)).convert('RGBA'); w = im.width; d = ImageDraw.Draw(im)
    safe = .14 if 'maskable' in name else .04          # у маскируемого значка края обрезаются
    bw, bh, m = w * .40, w * .26, w * safe
    box = [w - m - bw, w - m - bh, w - m, w - m]
    d.rounded_rectangle(box, radius=bh * .34, fill='#B3261E', outline='#FFF6E6', width=max(2, w // 64))
    f = ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', int(bh * .66))
    d.text(((box[0] + box[2]) / 2, (box[1] + box[3]) / 2), 'ES', font=f, fill='#FFF6E6', anchor='mm')
    im.save(os.path.join(here, 'icons', name))
