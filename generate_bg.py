import random
import re

def generate_stars(count, color):
    shadows = []
    for _ in range(count):
        x = random.randint(0, 3000)
        y = random.randint(0, 3000)
        shadows.append(f"{x}px {y}px {color}")
    return ", ".join(shadows)

shadow_small = generate_stars(300, 'rgba(255,255,255,0.6)')
shadow_medium = generate_stars(100, 'rgba(0, 240, 255, 0.8)')
shadow_large = generate_stars(40, 'rgba(199, 112, 255, 1)')

css_addition = f"""
/* ANIMATED STARFIELD */
@keyframes animStar {{
  from {{ transform: translateY(0); }}
  to {{ transform: translateY(-3000px); }}
}}

.stars-small {{
  width: 1px;
  height: 1px;
  background: transparent;
  box-shadow: {shadow_small};
  animation: animStar 100s linear infinite;
}}
.stars-small:after {{
  content: " ";
  position: absolute;
  top: 3000px;
  width: 1px;
  height: 1px;
  background: transparent;
  box-shadow: {shadow_small};
}}

.stars-medium {{
  width: 2px;
  height: 2px;
  background: transparent;
  box-shadow: {shadow_medium};
  animation: animStar 60s linear infinite;
  border-radius: 50%;
}}
.stars-medium:after {{
  content: " ";
  position: absolute;
  top: 3000px;
  width: 2px;
  height: 2px;
  background: transparent;
  box-shadow: {shadow_medium};
  border-radius: 50%;
}}

.stars-large {{
  width: 3px;
  height: 3px;
  background: transparent;
  box-shadow: {shadow_large};
  animation: animStar 30s linear infinite;
  border-radius: 50%;
  box-shadow: {shadow_large};
}}
.stars-large:after {{
  content: " ";
  position: absolute;
  top: 3000px;
  width: 3px;
  height: 3px;
  background: transparent;
  box-shadow: {shadow_large};
  border-radius: 50%;
}}

.bg-aurora {{
  position: fixed;
  inset: -50%;
  background: 
    radial-gradient(circle at 50% 50%, rgba(0, 240, 255, 0.08), transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(199, 112, 255, 0.05), transparent 30%),
    radial-gradient(circle at 20% 80%, rgba(0, 240, 255, 0.05), transparent 40%);
  animation: auroraFlow 20s ease-in-out infinite alternate;
  z-index: -5;
  pointer-events: none;
}}
@keyframes auroraFlow {{
  0% {{ transform: rotate(0deg) scale(1); }}
  100% {{ transform: rotate(5deg) scale(1.1); }}
}}

.light .stars-small,
.light .stars-medium,
.light .stars-large {{
  opacity: 0.15;
  filter: invert(1);
}}
.light .bg-aurora {{
  background: 
    radial-gradient(circle at 50% 50%, rgba(14, 165, 233, 0.08), transparent 40%),
    radial-gradient(circle at 80% 20%, rgba(124, 58, 237, 0.05), transparent 30%);
}}
"""

with open("app/globals.css", "r") as f:
    css = f.read()

# Remove old background classes safely
css = re.sub(r'\.bg-cinematic-glow\s*\{[\s\S]*?\}', '', css)
css = re.sub(r'\.bg-layered-particles\s*\{[\s\S]*?\}', '', css)
css = re.sub(r'\.bg-manga-grid\s*\{[\s\S]*?\}', '', css)

# Append new CSS
css += css_addition

with open("app/globals.css", "w") as f:
    f.write(css)

# Update page.tsx
with open("app/page.tsx", "r") as f:
    page = f.read()

old_bgs = """      <div className="bg-cinematic-glow" />
      <div className="bg-layered-particles" />
      <div className="bg-manga-grid" />
      <div className="bg-vignette" />"""

new_bgs = """      <div className="bg-aurora" />
      <div className="fixed inset-0 z-[-4] pointer-events-none">
        <div className="stars-small" />
        <div className="stars-medium" />
        <div className="stars-large" />
      </div>
      <div className="bg-vignette" />"""

page = page.replace(old_bgs, new_bgs)

with open("app/page.tsx", "w") as f:
    f.write(page)

print("Starfield generated.")
