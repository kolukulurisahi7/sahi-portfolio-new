import re

files = ["app/page.tsx", "app/components/PortfolioSections.tsx"]

for filepath in files:
    with open(filepath, "r") as f:
        content = f.read()

    # Fix text colors that I broke with dark: classes
    content = content.replace("text-slate-800 dark:text-white", "text-[var(--fg-primary)]")
    content = content.replace("text-slate-600 dark:text-slate-400", "text-[var(--fg-muted)]")
    
    # Fix backgrounds that I broke with dark: classes
    content = content.replace("bg-white dark:bg-[#0a0e17]/80", "bg-[var(--card-bg)]")
    content = content.replace("border-slate-300 dark:border-white/10", "border-[var(--card-border)]")
    content = content.replace("dark:bg-[#02060f]/60", "")
    content = content.replace("dark:border-[#00f0ff]/30", "")
    content = content.replace("bg-slate-200 dark:bg-white/5", "bg-[var(--glass-bg)] border-[var(--glass-border)]")
    
    # Fix explicit cyan tags that are invisible in light mode
    content = content.replace("text-[#00f0ff] bg-[#00f0ff]/10 border border-[#00f0ff]/30", "text-[var(--cyan-main)] bg-[var(--cyan-glow)] border border-[var(--cyan-main)]")
    
    # Also fix any other explicit colors in AI tags
    content = content.replace("text-[#c770ff] bg-[#c770ff]/10 border border-[#c770ff]/30", "text-[var(--violet-main)] bg-[var(--violet-glow)] border border-[var(--violet-main)]")
    
    # Fix the footer background issue
    content = content.replace("bg-[var(--bg-surface)] dark:bg-[#02060f]/80", "bg-[var(--bg-surface)]")
    
    # Fix Code card background inline if there is one
    # Actually code card relies on globals.css .code-card so that's fine.
    
    # In page.tsx:
    content = content.replace("text-slate-800 dark:text-white", "text-[var(--fg-primary)]")
    content = content.replace("text-slate-600 dark:text-slate-400", "text-[var(--fg-muted)]")

    with open(filepath, "w") as f:
        f.write(content)

print("Theme bugs fixed using CSS variables")
