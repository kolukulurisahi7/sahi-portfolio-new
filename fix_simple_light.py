import re

with open("app/globals.css", "r") as f:
    css = f.read()

# We need to replace the entire .light block and its specific rules.
# Let's find the start of .light and just write a new version.
# Since we appended a bunch of .light rules at the bottom of globals.css earlier,
# we can use regex to remove them.
css = re.sub(r'\.light \.bg-cinematic-glow \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.bg-layered-particles \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.bg-manga-grid \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.bg-vignette \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.anime-nav \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.nav-link \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.theme-switch \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.code-card \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.code-block \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.code-card-title \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.code-card-footer \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.portrait-frame \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.portrait-footer \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.hero-heading-highlight \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.hero-skill-chip \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.hero-skill-chip:hover \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.hero-role \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.hero-badge \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.card-inner \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.anime-card:hover \.card-inner \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.heading-number \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.heading-pretitle \{.*?\n\}\n', '', css, flags=re.DOTALL)
css = re.sub(r'\.light \.section-heading-anime h2 \{.*?\n\}\n', '', css, flags=re.DOTALL)

# Re-add simple rules
simple_light_css = """
.light .bg-cinematic-glow,
.light .bg-layered-particles,
.light .bg-manga-grid,
.light .bg-vignette {
  background: none;
  background-image: none;
}
.light .anime-nav {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.light .nav-link {
  color: #0f172a;
}
.light .theme-switch {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}
.light .code-card {
  background: #020617;
  border: 1px solid #0ea5e9;
}
.light .code-block {
  color: #f1f5f9;
}
.light .code-card-title {
  color: #ffffff;
}
.light .code-card-footer {
  background: #0ea5e9;
  color: #ffffff;
  border: none;
}
.light .portrait-frame {
  border: 2px solid #cbd5e1;
  background: #ffffff;
}
.light .portrait-footer {
  background: #0f172a;
  color: #ffffff;
}
.light .hero-heading-highlight {
  background: none;
  -webkit-background-clip: border-box;
  color: #020617;
}
.light .hero-skill-chip {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  color: #0f172a;
  box-shadow: none;
}
.light .hero-skill-chip:hover {
  border-color: #0ea5e9;
}
.light .hero-role {
  background: #f8fafc;
  border: 1px solid #cbd5e1;
  color: #0f172a;
}
.light .hero-badge {
  color: #0f172a;
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: none;
}
.light .card-inner {
  background: #ffffff;
  border: 1px solid #cbd5e1;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.05);
}
.light .anime-card:hover .card-inner {
  box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  border-color: #0ea5e9;
}
.light .heading-number {
  color: #0ea5e9;
}
.light .heading-pretitle {
  color: #475569;
}
.light .section-heading-anime h2 {
  color: #020617;
}
.light .nav-menu-mobile {
  background: #ffffff;
  border: 1px solid #cbd5e1;
}
.light .nav-menu-links a {
  color: #0f172a;
  background: #f8fafc;
}
"""

css += simple_light_css

# Update the main .light variable block
old_light_block = r'\.light \{[\s\S]*?\}'
new_light_block = """
.light {
  color-scheme: light;
  --bg-base: #f8fafc;
  --bg-surface: #ffffff;
  --fg-primary: #020617;
  --fg-muted: #475569;
  --cyan-main: #0ea5e9;
  --cyan-glow: rgba(14, 165, 233, 0.2);
  --violet-main: #6366f1;
  --violet-glow: rgba(99, 102, 241, 0.2);
  --card-border: #cbd5e1;
  --card-bg: #ffffff;
  --card-bg-hover: #ffffff;
  --btn-text: #020617;
  --btn-bg: #ffffff;
  --btn-border: #cbd5e1;
  --glass-bg: #ffffff;
  --glass-border: #cbd5e1;
}
"""
css = re.sub(old_light_block, new_light_block, css, count=1)

with open("app/globals.css", "w") as f:
    f.write(css)

# Update page.tsx inline backgrounds that we made complex before
with open("app/page.tsx", "r") as f:
    page = f.read()

page = page.replace("bg-[rgba(255,255,255,0.55)]", "bg-white")
page = page.replace("border-[rgba(14,165,233,0.3)]", "border-slate-300")
# The glass-bg uses variables now, which is #ffffff in light mode, so that's good.

with open("app/page.tsx", "w") as f:
    f.write(page)

# Update PortfolioSections.tsx
with open("app/components/PortfolioSections.tsx", "r") as f:
    sections = f.read()

# Replace any explicit backgrounds that conflict
sections = sections.replace("bg-[var(--glass-bg)] dark:bg-[#0a0e17]/80", "bg-white dark:bg-[#0a0e17]/80")
sections = sections.replace("border border-[var(--glass-border)] dark:border-[#c770ff]/20", "border border-slate-300 dark:border-white/10")

with open("app/components/PortfolioSections.tsx", "w") as f:
    f.write(sections)

print("Simple light mode configured")
