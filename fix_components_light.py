import re

with open("app/components/PortfolioSections.tsx", "r") as f:
    content = f.read()

# Fix spacing: mt-32 -> mt-20
content = content.replace("mt-32", "mt-20")

# AI/ML Section background
content = content.replace("bg-[#0a0e17]/80 border border-[#c770ff]/20", "bg-[var(--glass-bg)] dark:bg-[#0a0e17]/80 border border-[var(--glass-border)] dark:border-[#c770ff]/20")

# Projects secondary button background
content = content.replace("bg-[var(--glass-bg)] border border-[var(--glass-border)] text-[var(--fg-primary)]/70", "bg-[var(--btn-bg)] border border-[var(--btn-border)] text-[var(--btn-text)]")

# Footer background
content = content.replace("bg-[#02060f]/80", "bg-[var(--bg-surface)] dark:bg-[#02060f]/80")

# Section heading font spacing adjustments (if any are huge)
# Currently: section-heading-anime is defined in globals.css

with open("app/components/PortfolioSections.tsx", "w") as f:
    f.write(content)

print("PortfolioSections updated")
