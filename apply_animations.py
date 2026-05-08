import re

# Update globals.css
with open("app/globals.css", "r") as f:
    css = f.read()

animation_css = """
@keyframes gradient-flow {
  0% { background-position: 0% 50%; }
  50% { background-position: 100% 50%; }
  100% { background-position: 0% 50%; }
}
.hero-heading-highlight {
  display: block;
  background: linear-gradient(120deg, #8afcff, #a16bff, #dbb2ff, #8afcff);
  background-size: 200% auto;
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  animation: gradient-flow 4s linear infinite;
}
"""
css = re.sub(r'\.hero-heading-highlight\s*\{[\s\S]*?\}', animation_css, css)

with open("app/globals.css", "w") as f:
    f.write(css)

# Update page.tsx
with open("app/page.tsx", "r") as f:
    page = f.read()

typewriter_component = """
const Typewriter = ({ text, delay = 40 }: { text: string, delay?: number }) => {
  const [currentText, setCurrentText] = useState("");
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < text.length) {
        setCurrentText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
      }
    }, delay);
    return () => clearInterval(interval);
  }, [text, delay]);
  return <span>{currentText}<span className="animate-pulse inline-block w-2 h-4 ml-1 bg-current opacity-80" /></span>;
};
"""

# Insert the typewriter component right above the Hero component
page = re.sub(r'function Hero\(\) \{', typewriter_component + '\nfunction Hero() {', page)

# Update the hero role to use Typewriter
page = page.replace(
    '<p className="hero-role mt-2 mb-4">&lt; /&gt; JAVA FULL STACK DEVELOPER /&gt;&gt;</p>',
    '<p className="hero-role mt-2 mb-4"><Typewriter text="< /> JAVA FULL STACK DEVELOPER />>" /></p>'
)

# Float the LeftSidePanel
page = page.replace(
    '<LeftSidePanel />',
    '<motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}><LeftSidePanel /></motion.div>'
)

# Float the code-card
page = page.replace(
    '<div className="code-card w-full max-w-[390px] mx-auto">',
    '<motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }} className="code-card w-full max-w-[390px] mx-auto">'
)
# Close motion.div for code-card.
# The code-card is closed with a </div>. Let's find it.
# It ends with <div className="code-card-footer !mt-2">Java</div> \n </div>
page = page.replace(
    '<div className="code-card-footer !mt-2">Java</div>\n          </div>',
    '<div className="code-card-footer !mt-2">Java</div>\n          </motion.div>'
)


with open("app/page.tsx", "w") as f:
    f.write(page)

print("Animations applied successfully.")
