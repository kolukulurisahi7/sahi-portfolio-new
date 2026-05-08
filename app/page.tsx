"use client";

import Image from "next/image";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { useTheme } from "next-themes";
import {
  ArrowDownToLine,
  ArrowRight,
  Download,
  GitBranch,
  Link,
  Mail,
  Moon,
  Rocket,
  Send,
  Sun,
  Menu,
  X,
  Terminal,
  Zap,
  Layers,
  Cpu,
  Leaf,
  Cloud,
  Database,
  Sparkles
} from "lucide-react";

import {
  AboutSection,
  ProjectsSection,
  SkillsSection,
  AiToolsSection,
  AiMlJourneySection,
  CertificationsSection,
  EducationSection,
  LearningExperiencesSection,
  BeyondCodeSection,
  ContactSection,
  Footer
} from "./components/PortfolioSections";

// Nav items
const navItems = [
  "Home",
  "About",
  "Projects",
  "Skills",
  "AI Tools",
  "AI/ML Journey",
  "Certifications",
  "Education",
  "Beyond Code",
  "Contact",
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <main className="anime-theme target-page" id="home">
      <div className="bg-coastal" />
      <div className="bg-vignette" />

      <div className="relative z-10 mx-auto min-h-screen w-full max-w-[1536px] px-6 md:px-10 lg:px-16 pb-20">
        <Navbar />
        <Hero />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <AiToolsSection />
        <AiMlJourneySection />
        <CertificationsSection />
        <EducationSection />
        <LearningExperiencesSection />
        <BeyondCodeSection />
        <ContactSection />
      </div>
      <Footer />
    </main>
  );
}

function LeftSidePanel() {
  return (
    <div className="hidden lg:flex flex-col items-center py-6 px-4 rounded-3xl border border-[var(--glass-border)] bg-[var(--glass-bg)] backdrop-blur-md shadow-[0_0_30px_rgba(0,240,255,0.1),inset_0_0_15px_rgba(0,240,255,0.05)] w-full max-w-[160px] h-fit">
      <div className="text-[var(--cyan-main)] text-[2rem] font-black mb-6 drop-shadow-[0_0_15px_rgba(0,240,255,0.8)] tracking-tighter">
        &lt;/&gt;
      </div>
      <div className="flex flex-col gap-3 font-mono text-[var(--fg-muted)] text-[0.8rem] tracking-[0.15em] uppercase text-center w-full">
        <span className="hover:text-[var(--cyan-main)] transition-colors cursor-default">Build.</span>
        <span className="hover:text-[var(--cyan-main)] transition-colors cursor-default">Scale.</span>
        <span className="hover:text-[var(--cyan-main)] transition-colors cursor-default">Automate.</span>
        <span className="hover:text-[var(--cyan-main)] transition-colors cursor-default">Innovate.</span>
      </div>

      <div className="w-full h-px bg-gradient-to-r from-transparent via-[#00f0ff]/30 to-transparent my-6"></div>

      <div className="flex flex-col w-full gap-4">
        <div className="text-[var(--cyan-main)] text-[0.55rem] font-bold uppercase tracking-[0.2em] text-center opacity-100">
          System Status
        </div>
        
        <div className="flex flex-col gap-3 text-[0.65rem] font-mono tracking-widest w-full">
          <div className="flex items-center justify-between w-full">
            <span className="text-[var(--fg-muted)]">Backend</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--fg-primary)]">Online</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan-main)] shadow-[0_0_5px_var(--cyan-main)]"></span>
            </div>
          </div>
          
          <div className="flex items-center justify-between w-full">
            <span className="text-[var(--fg-muted)]">Cloud</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--fg-primary)]">Ready</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--cyan-main)] shadow-[0_0_5px_var(--cyan-main)]"></span>
            </div>
          </div>
          
          <div className="flex items-center justify-between w-full">
            <span className="text-[var(--fg-muted)]">AI/ML</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--fg-primary)]">Active</span>
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--violet-main)] shadow-[0_0_5px_var(--violet-main)]"></span>
            </div>
          </div>
          
          <div className="flex items-center justify-between w-full">
            <span className="text-[var(--fg-muted)]">Learn</span>
            <div className="flex items-center gap-1.5">
              <span className="text-[var(--fg-primary)]">Active</span>
              <span className="w-1.5 h-1.5 rounded-full bg-green-500 dark:bg-green-400 "></span>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-8 flex flex-col items-center gap-3">
        <div className="relative h-12 w-[2px] bg-[var(--glass-bg)] rounded-full overflow-hidden">
          <motion.div 
            className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-transparent via-[#00f0ff] to-transparent"
            animate={{ y: ["-100%", "200%"] }}
            transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          />
        </div>
        <div className="text-[0.55rem] text-[var(--fg-muted)] uppercase tracking-[0.25em] opacity-90">
          Mode: Builder
        </div>
      </div>
    </div>
  );
}

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  
  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");
  const toggleMenu = () => setMenuOpen((prev) => !prev);

  const getHref = (item: string) => {
    if (item === "Home") return "#home";
    if (item === "AI/ML") return "#ai-ml";
    return `#${item.toLowerCase().replaceAll(" ", "-").replaceAll("/", "-")}`;
  };

  return (
    <nav className="anime-nav">
      
        <div className="nav-logo">
          <span className="logo-brace text-[var(--cyan-main)]">&lt;</span>
          <span className="logo-text text-[var(--fg-primary)]">Sahi</span>
          <span className="logo-brace text-[var(--violet-main)]">/&gt;</span>
        </div>

        <div className="hidden lg:flex nav-links">
          {navItems.map((item) => (
            <a key={item} href={getHref(item)} className="nav-link">
              {item}
            </a>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4">
          <button onClick={toggleTheme} className="theme-switch" aria-label="Toggle Theme">
            {theme === "dark" ? (
              <>
                <Moon size={16} />
                <span>Cyber Night</span>
              </>
            ) : (
              <>
                <Sun size={16} />
                <span>Light Mode</span>
              </>
            )}
          </button>
          <a href="#contact" className="btn-contact-nav">
            <span className="btn-text">Connect</span>
          </a>
        </div>

        <button type="button" className="nav-menu-button lg:hidden" onClick={toggleMenu} aria-label="Toggle menu">
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>

      {menuOpen && (
        <div className="nav-menu-mobile lg:hidden">
          <div className="nav-menu-links">
            {navItems.map((item) => (
              <a
                key={item}
                href={getHref(item)}
                onClick={() => setMenuOpen(false)}
                className={item === "Home" ? "active" : undefined}
              >
                {item}
              </a>
            ))}
          </div>
          <div className="nav-menu-actions">
            <button onClick={toggleTheme} className="theme-switch mobile" aria-label="Toggle Theme">
              {theme === "dark" ? (
                <>
                  <Moon size={16} />
                  <span>Cyber Night</span>
                </>
              ) : (
                <>
                  <Sun size={16} />
                  <span>Light Mode</span>
                </>
              )}
            </button>
            <a href="mailto:kolukuluri.sahi9@gmail.com" className="btn-contact-nav mobile" aria-label="Contact">
              <Send size={16} />
              <span>Contact</span>
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}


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

function Hero() {
  return (
    <motion.section
      className="anime-hero mt-2 md:mt-4 min-h-[calc(100vh-96px)] flex flex-col justify-center"
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, ease: "easeOut" }}
    >
      <div className="w-full grid grid-cols-1 lg:grid-cols-[220px_minmax(520px,1fr)_520px] gap-6 xl:gap-8 items-start">
        <motion.div animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 6, ease: "easeInOut" }}><LeftSidePanel /></motion.div>

        <div className="hero-content text-center mx-auto flex flex-col items-center w-full max-w-[700px] mt-2">
          <div className="hero-badge mb-4">BUILDING THE FUTURE, ONE LINE AT A TIME</div>

          <h1 className="hero-heading">
            <span className="text-[var(--fg-primary)] dark:drop-shadow-[0_0_15px_rgba(255,255,255,0.4)]">Sahi</span>
            <span className="hero-heading-highlight">Kolukuluri</span>
          </h1>

          <p className="hero-role mt-2 mb-4"><Typewriter text="< /> JAVA FULL STACK DEVELOPER />>" /></p>

          <p className="hero-desc">
            Building scalable backend systems, cloud APIs, microservices, and intelligent enterprise applications with precision and purpose.
          </p>

          <div className="flex flex-wrap justify-center gap-2 mt-4 max-w-xl">
            {[
              { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg" },
              { name: "Spring Boot", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg" },
              { name: "Microservices", icon: null, Fallback: Layers },
              { name: "AWS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
              { name: "PostgreSQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" },
              { name: "Docker", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" },
            ].map((skill) => (
              <span key={skill.name} className="hero-skill-chip">
                {skill.icon ? (
                  <img src={skill.icon} alt={skill.name} className="w-[18px] h-[18px] object-contain" />
                ) : skill.Fallback ? (
                  <skill.Fallback size={18} className="text-[var(--cyan-main)]" />
                ) : null}
                {skill.name}
              </span>
            ))}
          </div>

          <div className="hero-cta-block mt-5 flex flex-col items-center gap-3 w-full">
            <div className="hero-main-actions flex flex-wrap justify-center gap-3">
              <a
                href="#projects"
                className="cta-primary !min-h-[48px] !text-sm"
              >
                <span>Explore Projects</span>
                <ArrowRight size={16} />
              </a>
              <a
                href="/resume.pdf"
                className="cta-secondary !min-h-[48px] !text-sm"
              >
                <Download size={16} />
                <span>Download Resume</span>
              </a>
              <a
                href="#contact"
                className="cta-secondary !min-h-[48px] !text-sm"
              >
                <Mail size={16} />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="hero-social-actions flex flex-wrap justify-center gap-3 mt-1">
              <a
                href="https://github.com/kolukulurisahi7"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link !min-h-[36px] !text-[0.8rem] !px-4"
              >
                <GitBranch size={14} />
                <span>GitHub</span>
              </a>
              <a
                href="https://www.linkedin.com/in/skolukuluri"
                target="_blank"
                rel="noopener noreferrer"
                className="social-link !min-h-[36px] !text-[0.8rem] !px-4"
              >
                <Link size={14} />
                <span>LinkedIn</span>
              </a>
              <a
                href="mailto:kolukuluri.sahi9@gmail.com"
                className="social-link !min-h-[36px] !text-[0.8rem] !px-4"
              >
                <Mail size={14} />
                <span>Email Me</span>
              </a>
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-[20px] items-center w-full max-w-[500px] mx-auto lg:mx-0">
          <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 7, ease: "easeInOut" }} className="code-card w-full max-w-[390px] mx-auto">
            <div className="code-card-toolbar">
              <div className="traffic-dots">
                <span className="dot red" />
                <span className="dot yellow" />
                <span className="dot green" />
              </div>
              <span className="code-card-title">Developer Mode</span>
            </div>

            <pre className="code-block overflow-x-auto text-[0.7rem] sm:text-xs">
{`01 public class SahiKolukuluri {
02     public String buildSolutions() {
03         return "Scalable. Reliable. Intelligent.";
04     }
05 
06     public void solveProblems() {
07         while (true) {
08             Code. Learn. Deploy. Repeat();
09         }
10     }
11 }`}
            </pre>

            <div className="code-card-footer !mt-2">Java</div>
          </motion.div>

          <div className="portrait-card w-full max-w-[500px] mx-auto group">
            <div className="portrait-frame relative overflow-hidden">
              <Image
                src="/images/sahi-portrait.jpg"
                alt="Sahi Kolukuluri portrait"
                fill
                priority
                className="portrait-img transition-transform duration-700 group-hover:scale-110"
              />
              
              {/* Interactive Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#020617]/90 via-[#020617]/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end items-center pb-16">
                <div className="translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500 delay-100 flex gap-4">
                  <a href="https://github.com/kolukulurisahi7" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-[var(--cyan-main)] text-white rounded-full backdrop-blur-md border border-white/20 transition-all hover:scale-110" aria-label="GitHub">
                    <GitBranch size={20} />
                  </a>
                  <a href="https://www.linkedin.com/in/skolukuluri" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-[var(--violet-main)] text-white rounded-full backdrop-blur-md border border-white/20 transition-all hover:scale-110" aria-label="LinkedIn">
                    <Link size={20} />
                  </a>
                  <a href="/resume.pdf" target="_blank" rel="noopener noreferrer" className="p-3 bg-white/10 hover:bg-[var(--cyan-main)] text-white rounded-full backdrop-blur-md border border-white/20 transition-all hover:scale-110" aria-label="Resume">
                    <Download size={20} />
                  </a>
                </div>
              </div>

              <div className="portrait-overlay pointer-events-none" />
              <div className="portrait-footer z-10 relative bg-[var(--bg-surface)]/90 backdrop-blur-md border-t border-[var(--glass-border)] group-hover:border-[var(--cyan-main)]/50 transition-colors">
                <span className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[var(--cyan-main)] animate-pulse shadow-[0_0_8px_var(--cyan-main)]"></span>
                  System Online
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.section>
  );
}


