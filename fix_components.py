import re

with open("app/page.tsx", "r") as f:
    page = f.read()

# LeftSidePanel fixes
# The panel has bg-[#02060f]/60 and border-[#00f0ff]/30. We can replace these with var(--glass-bg) and var(--glass-border) 
# OR use tailwind classes dark:bg-[#02060f]/60 bg-white/55 dark:border-[#00f0ff]/30 border-[rgba(14,165,233,0.3)]
page = page.replace("bg-[#02060f]/60", "bg-[rgba(255,255,255,0.55)] dark:bg-[#02060f]/60")
page = page.replace("border-[#00f0ff]/30", "border-[rgba(14,165,233,0.3)] dark:border-[#00f0ff]/30")

# text-[#9cb5d3] to text-[var(--fg-muted)] was done previously.
page = page.replace("text-white", "text-slate-800 dark:text-white")

# Status dots in LeftPanel
page = page.replace("bg-white/5 rounded-full overflow-hidden", "bg-slate-200 dark:bg-white/5 rounded-full overflow-hidden")

with open("app/page.tsx", "w") as f:
    f.write(page)


with open("app/components/PortfolioSections.tsx", "r") as f:
    sections = f.read()

# Make sure badges are updated if they contain text-white
sections = sections.replace("text-white", "text-slate-800 dark:text-white")

with open("app/components/PortfolioSections.tsx", "w") as f:
    f.write(sections)

print("Components updated")
