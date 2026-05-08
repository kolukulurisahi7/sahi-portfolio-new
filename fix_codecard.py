import re

with open("app/globals.css", "r") as f:
    css = f.read()

# Append light mode overrides for Code Card and Portrait Card
code_card_css = """
.light .code-card {
  background: #07111f;
  border: 1px solid rgba(14, 165, 233, 0.4);
}
.light .code-block {
  color: #e2e8f0; /* slate-200 */
}
.light .code-card-title {
  color: #e2e8f0;
}
.light .code-card-footer {
  background: rgba(14, 165, 233, 0.15);
  color: #38bdf8;
  border: 1px solid rgba(14, 165, 233, 0.3);
}
.light .portrait-frame {
  border: 2px solid rgba(14, 165, 233, 0.25);
  background: rgba(255,255,255,0.8);
}
.light .portrait-footer {
  background: rgba(255,255,255,0.85);
  color: #0f172a;
}
"""

if ".light .code-card" not in css:
    css += code_card_css

with open("app/globals.css", "w") as f:
    f.write(css)

print("Code card css updated")
