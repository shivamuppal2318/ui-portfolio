import cv2
import numpy as np
from PIL import Image

SRC = r"C:\Users\odckamgllan\.cursor\projects\c-Users-odckamgllan-Downloads-portfolio\assets\c__Users_odckamgllan_AppData_Roaming_Cursor_User_workspaceStorage_empty-window_images_logo___1_-dec8ff15-a8c0-4966-8f54-b79ce9f9ab42.png"

img = Image.open(SRC).convert("RGBA").resize((600, 600), Image.Resampling.LANCZOS)
px = img.load()
mask = np.zeros((600, 600), np.uint8)
for y in range(600):
    for x in range(600):
        r, g, b, a = px[x, y]
        if not (r > 215 and g > 215 and b > 215) and r > 80:
            mask[y, x] = 255

kernel = np.ones((3, 3), np.uint8)
mask = cv2.morphologyEx(mask, cv2.MORPH_CLOSE, kernel, iterations=2)
contours, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
cnt = max(contours, key=cv2.contourArea)

# Chaikin smooth
def chaikin(points, iterations=3):
    pts = points.copy()
    for _ in range(iterations):
        new_pts = []
        for i in range(len(pts) - 1):
            p0, p1 = pts[i], pts[i + 1]
            q = 0.75 * p0 + 0.25 * p1
            r = 0.25 * p0 + 0.75 * p1
            new_pts.extend([q, r])
        new_pts.append(pts[-1])
        pts = np.array(new_pts)
    return pts

epsilon = 0.012 * cv2.arcLength(cnt, True)
approx = cv2.approxPolyDP(cnt, epsilon, True).reshape(-1, 2).astype(float)
smooth = chaikin(approx, 4)

xs, ys = smooth[:, 0], smooth[:, 1]
minx, maxx = xs.min(), xs.max()
miny, maxy = ys.min(), ys.max()
w, h = maxx - minx, maxy - miny
pad = 8
sx = (205 - pad * 2) / w
sy = (100 - pad * 2) / h

norm = []
for x, y in smooth:
    nx = round((x - minx) * sx + pad, 2)
    ny = round((y - miny) * sy + pad, 2)
    norm.append((nx, ny))

# SVG path with smooth quadratic curves
parts = [f"M{norm[0][0]},{norm[0][1]}"]
for i in range(1, len(norm) - 1):
    cx, cy = norm[i]
    nx, ny = norm[i + 1]
    mx, my = (cx + nx) / 2, (cy + ny) / 2
    parts.append(f"Q{cx},{cy} {mx},{my}")
parts.append(f"T{norm[-1][0]},{norm[-1][1]} Z")
path_d = " ".join(parts)

print("points", len(norm))
print(path_d[:300])

with open("public/logo-path-smooth.txt", "w") as f:
    f.write(path_d)
