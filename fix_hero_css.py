import re

with open("app/globals.css", "r") as f:
    css = f.read()

# Add specific .light overrides
hero_light_css = """
.light .hero-heading-highlight {
  background: linear-gradient(120deg, #0284c7, #7e22ce, #9333ea);
  -webkit-background-clip: text;
  color: transparent;
}
.light .hero-skill-chip {
  background: rgba(255, 255, 255, 0.75);
  border: 1px solid rgba(14, 165, 233, 0.25);
  color: #0f172a;
  box-shadow: 0 4px 15px rgba(14, 165, 233, 0.05);
}
.light .hero-skill-chip:hover {
  box-shadow: 0 0 15px rgba(14, 165, 233, 0.25);
  border-color: rgba(14, 165, 233, 0.5);
}
.light .hero-role {
  background: rgba(14, 165, 233, 0.1);
  border: 1px solid rgba(14, 165, 233, 0.25);
  color: #0369a1; /* even darker cyan for contrast */
}
.light .hero-badge {
  color: #0f172a;
  background: rgba(255,255,255,0.7);
  border: 1px solid rgba(14, 165, 233, 0.2);
  box-shadow: none;
}
"""

if ".light .hero-skill-chip" not in css:
    css += hero_light_css

with open("app/globals.css", "w") as f:
    f.write(css)

# Update page.tsx to remove inline shadow on 'Sahi' in light mode
with open("app/page.tsx", "r") as f:
    page = f.read()

page = page.replace('drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]', 'dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]')

with open("app/page.tsx", "w") as f:
    f.write(page)

print("Hero css fixed")
