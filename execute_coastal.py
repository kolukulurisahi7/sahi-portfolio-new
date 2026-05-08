import re

with open('app/globals.css', 'r') as f:
    css = f.read()

# Update :root
new_root = """:root {
  color-scheme: dark;
  --bg-base: #102a43;
  --bg-surface: rgba(26, 35, 58, 0.95);
  --fg-primary: #fff3e0;
  --fg-muted: #ffcc80;
  --cyan-main: #f4a261;
  --cyan-glow: rgba(244, 162, 97, 0.35);
  --violet-main: #2a9d8f;
  --violet-glow: rgba(42, 157, 143, 0.35);
  --card-border: rgba(255, 255, 255, 0.08);
  --card-bg: rgba(255, 255, 255, 0.02);
  --card-bg-hover: rgba(255, 255, 255, 0.05);
  --btn-text: #fff;
  --btn-bg: rgba(255, 255, 255, 0.06);
  --btn-border: rgba(244, 162, 97, 0.2);
  --glass-bg: rgba(255, 255, 255, 0.03);
  --glass-border: rgba(255, 255, 255, 0.1);
}"""

# Update .light
new_light = """.light {
  color-scheme: light;
  --bg-base: #fdfbf7;
  --bg-surface: #ffffff;
  --fg-primary: #212f3d;
  --fg-muted: #5d4037;
  --cyan-main: #e65100;
  --cyan-glow: rgba(230, 81, 0, 0.2);
  --violet-main: #00695c;
  --violet-glow: rgba(0, 105, 92, 0.2);
  --card-border: #d7ccc8;
  --card-bg: #ffffff;
  --card-bg-hover: #ffffff;
  --btn-text: #212f3d;
  --btn-bg: #ffffff;
  --btn-border: #d7ccc8;
  --glass-bg: #ffffff;
  --glass-border: #d7ccc8;
}"""

css = re.sub(r':root\s*\{[\s\S]*?\}', new_root, css, count=1)
css = re.sub(r'\.light\s*\{[\s\S]*?\}', new_light, css, count=1)

# Fix gradient highlight
css = css.replace('background: linear-gradient(120deg, #8afcff, #a16bff, #dbb2ff, #8afcff);', 'background: linear-gradient(120deg, var(--cyan-main), var(--violet-main), var(--cyan-main));')

# Remove the old starfield and aurora CSS
css = re.sub(r'/\* ANIMATED STARFIELD \*/[\s\S]*', '', css)

# Add the new Coastal Background
coastal_css = """
/* COASTAL BACKGROUND */
.bg-coastal {
  position: fixed;
  inset: 0;
  background: linear-gradient(180deg, #102a43 0%, #2a9d8f 60%, #f4a261 120%);
  z-index: -5;
  pointer-events: none;
}
.light .bg-coastal {
  background: linear-gradient(180deg, #b2ebf2 0%, #e0f7fa 40%, #ffcc80 100%);
}
.bg-vignette {
  position: fixed;
  inset: 0;
  background: radial-gradient(circle, transparent 48%, rgba(33, 47, 61, 0.6) 140%);
  z-index: -4;
  pointer-events: none;
}
"""
css += coastal_css

# Ensure .portrait-frame uses variables for box-shadow so it doesn't look like cyberpunk
css = css.replace('box-shadow: 0 0 90px rgba(0, 240, 255, 0.18), 0 0 110px rgba(199, 112, 255, 0.16), 0 28px 120px rgba(0, 32, 90, 0.36);', 'box-shadow: 0 0 90px var(--cyan-glow), 0 0 110px var(--violet-glow), 0 28px 120px rgba(0,0,0, 0.36);')
css = css.replace('border: 1.5px solid rgba(0, 240, 255, 0.18);', 'border: 1.5px solid var(--glass-border);')

with open('app/globals.css', 'w') as f:
    f.write(css)

with open('app/page.tsx', 'r') as f:
    page = f.read()

page = re.sub(r'<div className="bg-aurora" />[\s\S]*?<div className="bg-vignette" />', '<div className="bg-coastal" />\n      <div className="bg-vignette" />', page)

with open('app/page.tsx', 'w') as f:
    f.write(page)

print("Coastal theme executed.")
