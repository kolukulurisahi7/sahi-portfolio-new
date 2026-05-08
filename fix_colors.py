import re

files = ["app/components/PortfolioSections.tsx", "app/page.tsx"]

for filepath in files:
    with open(filepath, "r") as f:
        content = f.read()

    # Fix the closing tag in page.tsx
    if "page.tsx" in filepath:
        content = content.replace("</header>", "</nav>")

    # Fix hardcoded muted text color
    content = content.replace("text-[#9cb5d3]", "text-[var(--fg-muted)]")
    
    with open(filepath, "w") as f:
        f.write(content)

print("Done fixing colors and tags")
