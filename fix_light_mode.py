import re

with open("app/globals.css", "r") as f:
    css = f.read()

# 1. Light Mode Background Gradient
light_bg_css = """
.light .bg-cinematic-glow {
  background:
    radial-gradient(circle at 15% 20%, rgba(34,211,238,0.22), transparent 35%),
    radial-gradient(circle at 85% 15%, rgba(168,85,247,0.18), transparent 38%),
    linear-gradient(135deg, #f8fcff 0%, #eef8ff 45%, #f7f2ff 100%);
  opacity: 1;
}
.light .bg-layered-particles {
  background-image:
    radial-gradient(rgba(14, 165, 233, 0.08) 1px, transparent 1px),
    radial-gradient(rgba(14, 165, 233, 0.08) 1px, transparent 1px);
}
.light .bg-manga-grid {
  background-image:
    linear-gradient(rgba(14, 165, 233, 0.04) 1px, transparent 1px),
    linear-gradient(90deg, rgba(14, 165, 233, 0.04) 1px, transparent 1px);
}
.light .bg-vignette {
  background: radial-gradient(circle at center, transparent 40%, rgba(245, 251, 255, 0.4) 100%);
}
"""

if ".light .bg-cinematic-glow" not in css:
    css += light_bg_css

# Update --card-bg, --card-border, etc. in .light block
# We want white/cyan glass cards
css = css.replace("--card-bg: rgba(255, 255, 255, 0.7);", "--card-bg: rgba(255, 255, 255, 0.75);")
css = css.replace("--card-border: rgba(2, 132, 199, 0.2);", "--card-border: rgba(14, 165, 233, 0.25);")
css = css.replace("--btn-bg: rgba(255, 255, 255, 0.8);", "--btn-bg: rgba(255, 255, 255, 0.85);")
css = css.replace("--btn-border: rgba(2, 132, 199, 0.3);", "--btn-border: rgba(14, 165, 233, 0.25);")
css = css.replace("--glass-bg: rgba(255, 255, 255, 0.5);", "--glass-bg: rgba(255, 255, 255, 0.75);")
css = css.replace("--glass-border: rgba(2, 132, 199, 0.2);", "--glass-border: rgba(14, 165, 233, 0.25);")
css = css.replace("--bg-surface: rgba(255, 255, 255, 0.8);", "--bg-surface: rgba(255, 255, 255, 0.72);")

# Make text darker
css = css.replace("--fg-primary: #0f172a;", "--fg-primary: #0f172a;") # fine
css = css.replace("--fg-muted: #475569;", "--fg-muted: #334155;")

# Ensure button text is dark navy for secondary
css = css.replace("--btn-text: #0f172a;", "--btn-text: #0f172a;")

# Navbar styles
navbar_light_css = """
.light .navbar {
  background: rgba(255, 255, 255, 0.72);
  border: 1px solid rgba(14, 165, 233, 0.25);
  box-shadow: 0 10px 40px rgba(14, 165, 233, 0.08);
}
.light .nav-link {
  color: #1e293b;
}
.light .theme-switch {
  background: rgba(255, 255, 255, 0.8);
  border: 1px solid rgba(14, 165, 233, 0.25);
  color: #0f172a;
}
"""
if ".light .navbar" not in css:
    css += navbar_light_css

with open("app/globals.css", "w") as f:
    f.write(css)

print("Globals updated")
