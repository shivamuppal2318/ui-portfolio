import cv2
import numpy as np
from PIL import Image

SRC = r"C:\Users\odckamgllan\.cursor\projects\c-Users-odckamgllan-Downloads-portfolio\assets\c__Users_odckamgllan_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_logo___1_-dec8ff15-a8c0-4966-8f54-b79ce9f9ab42.png"

img = Image.open(SRC).convert("RGBA")
img = img.resize((800, 800), Image.Resampling.LANCZOS)
px = img.load()
mask = np.zeros((800, 800), dtype=np.uint8)
for y in range(800):
    for x in range(800):
        r, g, b, a = px[x, y]
        if not (r > 215 and g > 215 and b > 215):
            if r > 80:
                mask[y, x] = 255

kernel = np.ones((5, 5), np.uint8)
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel, iterations=2)

# distance transform for stroke width estimate
dist = cv2.distanceTransform(mask, cv2.DIST_L2, 5)
stroke_w = int(np.median(dist[dist > 0]) * 2.1)
stroke_w = max(28, min(stroke_w, 42))
print("stroke width", stroke_w)

# skeleton
skel = np.zeros(mask.shape, np.uint8)
element = cv2.getStructuringElement(cv2.MORPH_CROSS, (3, 3))
temp = mask.copy()
while True:
    eroded = cv2.erode(temp, element)
    opened = cv2.dilate(eroded, element)
    subset = cv2.subtract(temp, opened)
    skel = cv2.bitwise_or(skel, subset)
    temp = eroded.copy()
    if cv2.countNonZero(temp) == 0:
        break

# find longest contour on skeleton
contours, _ = cv2.findContours(skel, cv2.RETR_LIST, cv2.CHAIN_APPROX_NONE)
if not contours:
    contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)

cnt = max(contours, key=lambda c: cv2.arcLength(c, False))
epsilon = 0.004 * cv2.arcLength(cnt, True)
approx = cv2.approxPolyDP(cnt, epsilon, False)

xs = approx[:, 0, 0]
ys = approx[:, 0, 1]
minx, maxx = xs.min(), xs.max()
miny, maxy = ys.min(), ys.max()
w, h = maxx - minx, maxy - miny
pad = 20
vb_w, vb_h = 205, 100
sx = (vb_w - pad * 2) / w
sy = (vb_h - pad * 2) / h
s = min(sx, sy)

pts = []
for p in approx:
    x = round((p[0][0] - minx) * s + pad, 1)
    y = round((p[0][1] - miny) * s + pad, 1)
    pts.append((x, y))

path_cmds = [f"M{pts[0][0]},{pts[0][1]}"] + [f"L{x},{y}" for x, y in pts[1:]]
path_d = " ".join(path_cmds)

stroke_scaled = round(stroke_w * s * 0.55, 1)

svg = f"""<svg viewBox="0 0 {vb_w} {vb_h}" xmlns="http://www.w3.org/2000/svg">
<path d="{path_d}" fill="none" stroke="#EE2B3A" stroke-width="{stroke_scaled}" stroke-linecap="round" stroke-linejoin="round"/>
</svg>"""

with open("public/logo-stroke.svg", "w", encoding="utf-8") as f:
    f.write(svg)

print(f"points {len(pts)} stroke {stroke_scaled}")
print(path_d[:250])
