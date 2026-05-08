import re

with open("app/globals.css", "r") as f:
    css = f.read()

# Fix navbar classes in CSS
css = css.replace(".light .navbar", ".light .anime-nav")

# Add light mode card styles
light_cards_css = """
.light .card-inner {
  background: rgba(255,255,255,0.72);
  border: 1px solid rgba(14,165,233,0.22);
  box-shadow: 0 24px 60px rgba(15,23,42,0.10);
}
.light .anime-card:hover .card-inner {
  box-shadow: 0 0 20px rgba(14,165,233,0.25);
}
.light .heading-number {
  color: #0284c7;
}
.light .heading-pretitle {
  color: #0f172a;
}
.light .section-heading-anime h2 {
  color: #0f172a;
}
"""
if ".light .card-inner" not in css:
    css += light_cards_css

with open("app/globals.css", "w") as f:
    f.write(css)


with open("app/page.tsx", "r") as f:
    page = f.read()

# Fix Navbar classes
page = page.replace('className="navbar"', 'className="anime-nav"')
page = page.replace('<div className="nav-container">', '')
page = page.replace('</nav>', '</div>\n    </nav>') # fix div closure, wait this is risky.
# Let's just use regex for the navbar wrapper
page = re.sub(r'<nav className="anime-nav">\s*<div className="nav-container">', '<nav className="anime-nav">', page)
# Then I have an extra </div> before </nav>, I can just replace `</div>\n    </nav>` with `</nav>`
page = page.replace('</div>\n    </nav>', '</nav>')

# Fix left panel status labels
page = page.replace('opacity-80', 'opacity-100')
page = page.replace('opacity-60', 'opacity-90')

with open("app/page.tsx", "w") as f:
    f.write(page)


with open("app/components/PortfolioSections.tsx", "r") as f:
    sections = f.read()

# Fix section heading spacing
sections = sections.replace('mb-12', 'mb-8')

# Ensure text is readable in cards by applying text-[var(--fg-primary)] to headings
sections = sections.replace('text-[var(--fg-muted)]', 'text-slate-600 dark:text-slate-400')
sections = sections.replace('text-[var(--fg-primary)]', 'text-slate-800 dark:text-white')

with open("app/components/PortfolioSections.tsx", "w") as f:
    f.write(sections)

print("Full fixes applied")
