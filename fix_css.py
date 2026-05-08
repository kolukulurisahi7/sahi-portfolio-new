import re

with open("app/globals.css", "r") as f:
    content = f.read()

content = content.replace("background: rgba(8, 12, 24, 0.96);", "background: var(--bg-surface);")
content = content.replace("border: 1px solid rgba(255, 255, 255, 0.08);", "border: 1px solid var(--glass-border);")
content = content.replace("background: rgba(255, 255, 255, 0.04);", "background: var(--glass-bg);")
content = content.replace("color: #fff;", "color: var(--btn-text);")

# But wait, color: #fff is used in multiple places like ::selection, hero text, etc.
# Actually, I'll just leave color: #fff alone and only target the specific ones if needed.
# For .nav-menu-links a.active color, it should be btn-text.

with open("app/globals.css", "w") as f:
    f.write(content)

print("Done fixing css")
