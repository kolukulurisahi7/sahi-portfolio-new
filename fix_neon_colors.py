import re

files = ["app/components/PortfolioSections.tsx", "app/page.tsx"]

for filepath in files:
    with open(filepath, "r") as f:
        content = f.read()

    # Replace hardcoded neon cyan with variable
    content = content.replace("text-[#00f0ff]", "text-[var(--cyan-main)]")
    content = content.replace("bg-[#00f0ff]/10", "bg-[var(--cyan-glow)]")
    content = content.replace("bg-[#00f0ff]/20", "bg-[var(--cyan-glow)]")
    content = content.replace("border-[#00f0ff]/20", "border-[var(--cyan-main)]/30")
    content = content.replace("border-[#00f0ff]/30", "border-[var(--cyan-main)]/30")
    content = content.replace("shadow-[0_0_5px_#00f0ff]", "shadow-[0_0_5px_var(--cyan-main)]")
    content = content.replace("shadow-[0_0_8px_#00f0ff]", "shadow-[0_0_8px_var(--cyan-main)]")
    content = content.replace("bg-[#00f0ff]", "bg-[var(--cyan-main)]")
    
    # Replace hardcoded neon violet with variable
    content = content.replace("text-[#c770ff]", "text-[var(--violet-main)]")
    content = content.replace("bg-[#c770ff]/10", "bg-[var(--violet-glow)]")
    content = content.replace("border-[#c770ff]/20", "border-[var(--violet-main)]/30")
    content = content.replace("shadow-[0_0_5px_#c770ff]", "shadow-[0_0_5px_var(--violet-main)]")
    content = content.replace("shadow-[0_0_8px_#c770ff]", "shadow-[0_0_8px_var(--violet-main)]")
    content = content.replace("bg-[#c770ff]", "bg-[var(--violet-main)]")

    # Replace hardcoded green
    content = content.replace("text-green-400", "text-green-600 dark:text-green-400")
    content = content.replace("bg-green-400", "bg-green-500 dark:bg-green-400")
    content = content.replace("shadow-[0_0_5px_#4ade80]", "")
    content = content.replace("bg-green-500/10", "bg-green-500/10")
    content = content.replace("border-green-500/20", "border-green-500/20")
    
    # Any inline text-slate-800 dark:text-white might still be there from previous revert failure
    content = content.replace("text-slate-800 dark:text-white", "text-[var(--fg-primary)]")
    content = content.replace("text-slate-600 dark:text-slate-400", "text-[var(--fg-muted)]")

    with open(filepath, "w") as f:
        f.write(content)


with open("app/globals.css", "r") as f:
    css = f.read()

# Add Tailwind v4 dark mode class strategy
dark_variant = "\n@custom-variant dark (&:where(.dark, .dark *));\n"
if "@custom-variant dark" not in css:
    # Insert it right after @import "tailwindcss";
    css = css.replace('@import "tailwindcss";', '@import "tailwindcss";' + dark_variant)

with open("app/globals.css", "w") as f:
    f.write(css)

print("Neon colors replaced and dark variant configured")
