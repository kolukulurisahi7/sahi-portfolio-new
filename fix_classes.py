import re

files = ["app/components/PortfolioSections.tsx", "app/page.tsx"]

for filepath in files:
    with open(filepath, "r") as f:
        content = f.read()

    # Replace classes
    content = content.replace("text-white", "text-[var(--fg-primary)]")
    content = content.replace("bg-white/5", "bg-[var(--glass-bg)]")
    content = content.replace("bg-white/[0.03]", "bg-[var(--glass-bg)]")
    content = content.replace("border-white/10", "border-[var(--glass-border)]")
    
    with open(filepath, "w") as f:
        f.write(content)

print("Done")
