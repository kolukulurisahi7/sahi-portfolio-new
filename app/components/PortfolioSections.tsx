import React from "react";
import {
  BookOpen, Wrench, Server, TreePine, FolderGit2, Code, Terminal, Smartphone,
  ExternalLink, Database, Layout, MessageSquare, Shield, Settings, Bot,
  Code2, BrainCircuit, Lightbulb, Network, TrendingUp, Filter, BarChart, Award,
  BadgeCheck, GraduationCap, Library, Briefcase, Laptop, Building, Map, Coffee,
  Mountain, Compass, MapPin, Tent, Mail, Link, Send, Cpu, Cloud, Zap, ArrowRight,
  Globe, GitBranch, ChevronDown
} from "lucide-react";

function SectionHeading({ number, pretitle, title }: { number: string; pretitle: string; title: string }) {
  return (
    <div className="section-heading-anime mb-8">
      <div className="heading-number">{number}</div>
      <div>
        <span className="heading-pretitle">{pretitle}</span>
        <h2>{title}</h2>
      </div>
    </div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="01" pretitle="Character Profile" title="Curious mind. Builder at heart. Always learning." />
      
      <div className="flex flex-col gap-8">
        <div className="text-[var(--fg-muted)] leading-relaxed text-[1.05rem] max-w-4xl space-y-4">
          <p>
            I’m Sahi Kolukuluri, a Java Full Stack Developer focused on building scalable backend systems, cloud APIs, microservices, and modern enterprise applications.
          </p>
          <p>
            I enjoy figuring things out deeply, solving complex problems, and continuously improving through hands-on learning. My core strengths include Java, Spring Boot, REST APIs, Kafka, cloud-native development, and modern frontend technologies.
          </p>
          <p>
            I am also actively expanding into AI/ML to strengthen my ability to build smarter and more future-ready software solutions.
          </p>
          <p>
            Beyond technical work, I enjoy traveling, exploring new places and foods, and spending time in nature, especially waterfalls, trekking, forests, and peaceful outdoor environments. Having lived in India, Australia, and the USA, I bring adaptability, curiosity, and a broad perspective to my work.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
          {[
            { icon: BookOpen, title: "Independent Learner" },
            { icon: Wrench, title: "Problem Solver" },
            { icon: Server, title: "System Builder" },
            { icon: TreePine, title: "Nature Explorer" }
          ].map((item, i) => (
            <div key={i} className="anime-card min-h-[160px] !p-[1px]">
              <div className="card-border"></div>
              <div className="card-inner !p-6 flex flex-col items-center justify-center text-center gap-3">
                <div className="text-[var(--cyan-main)]"><item.icon size={28} /></div>
                <h3 className="text-[var(--fg-primary)] font-bold tracking-wider uppercase text-sm">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ProjectsSection() {
  const projects = [
    {
      title: "Job Automation Bot",
      summary: "A Python-based automation project for job scraping, recruiter contact extraction, and workflow support using web automation and email tooling.",
      tech: ["Python", "Selenium", "BeautifulSoup", "Gmail API", "GitHub Actions"],
      icon: Terminal,
      link: "https://github.com/kolukulurisahi7/job-automation-bot",
      btnLabel: "GitHub",
      btnIcon: GitBranch
    },
    {
      title: "Citi Bank Virtual Internship",
      summary: "A technology software development simulation project focused on building an internal tool for visualizing stock market risk and mapping loan management systems.",
      tech: ["Java", "API Development", "Data Visualization", "UML", "Machine Learning"],
      icon: Building,
      link: "https://github.com/kolukulurisahi7/Citi_bank_Virtual_internship",
      btnLabel: "GitHub",
      btnIcon: GitBranch
    },
    {
      title: "Midas System (Forage)",
      summary: "A Spring Boot and Kafka-based financial transaction processing project focused on event-driven communication, validation, persistence, and incentive integration.",
      tech: ["Java", "Spring Boot", "Kafka", "H2", "REST API", "JPA"],
      icon: Server,
      link: "https://github.com/kolukulurisahi7/forage-midas",
      btnLabel: "GitHub",
      btnIcon: GitBranch
    },
    {
      title: "Guess Number Android App",
      summary: "A native Android game project built to practice mobile application fundamentals, user input validation, and clean UI state management.",
      tech: ["Java/Kotlin", "Android SDK", "Android Studio", "Mobile UI"],
      icon: Smartphone,
      link: "https://github.com/kolukulurisahi7/GuessNumber_Android_App",
      btnLabel: "GitHub",
      btnIcon: GitBranch
    }
  ];

  return (
    <section id="projects" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="02" pretitle="Featured Missions" title="Projects that show how I build, automate, and solve." />
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-10">
        {projects.map((proj, idx) => (
          <div key={idx} className="anime-card flex flex-col h-full !min-h-[380px]">
            <div className="card-glare"></div>
            <div className="card-border"></div>
            <div className="card-inner flex-1 flex flex-col h-full">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-12 h-12 rounded-xl bg-[var(--cyan-glow)] border border-[var(--cyan-main)]/30 flex items-center justify-center text-[var(--cyan-main)] shrink-0">
                  <proj.icon size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-black text-[var(--fg-primary)] tracking-wide">{proj.title}</h3>
                </div>
              </div>
              <p className="text-[var(--fg-muted)] leading-relaxed mb-6 flex-1 text-sm md:text-base">
                {proj.summary}
              </p>
              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {proj.tech.map(t => (
                  <span key={t} className="px-3 py-1 text-[0.75rem] font-bold uppercase tracking-wider text-[var(--violet-main)] bg-[var(--violet-glow)] border border-[var(--violet-main)]/30 rounded-full">
                    {t}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-auto">
                <a href={proj.link} className="inline-flex items-center gap-2 px-5 py-2.5 bg-[var(--cyan-glow)] hover:bg-[var(--cyan-glow)] border border-[var(--cyan-main)]/30 text-[var(--cyan-main)] rounded-full text-sm font-bold uppercase tracking-wider transition-all">
                  <proj.btnIcon size={16} />
                  {proj.btnLabel}
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function SkillsSection() {
  const groups = [
    { title: "Backend Development", icon: Server, desc: "Building the core logic and robust APIs.", skills: ["Java", "Spring Boot", "REST APIs", "SOAP Services", "Microservices", "Hibernate", "JPA"] },
    { title: "Frontend Engineering", icon: Layout, desc: "Crafting intuitive and responsive user interfaces.", skills: ["Angular", "React", "TypeScript", "HTML5", "CSS3", "Responsive UI"] },
    { title: "Cloud & DevOps", icon: Cloud, desc: "Deploying and scaling applications seamlessly.", skills: ["AWS", "Docker", "Kubernetes", "Jenkins", "GitHub", "CI/CD"] },
    { title: "Messaging & Data", icon: Database, desc: "Managing event-driven workflows and data storage.", skills: ["Kafka", "RabbitMQ", "Oracle", "PostgreSQL", "MongoDB", "MySQL"] },
    { title: "Automation", icon: Zap, desc: "Streamlining tasks through custom scripting.", skills: ["Python", "Selenium", "BeautifulSoup", "Web Scraping", "API Automation"] },
    { title: "Security & APIs", icon: Shield, desc: "Ensuring secure and structured communications.", skills: ["Spring Security", "OAuth2", "JWT", "Role-Based Access", "API Design"] },
  ];

  return (
    <section id="skills" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="03" pretitle="Power Stack" title="Tools and technologies I use to build solutions." />
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {groups.map((g, i) => (
          <div key={i} className="anime-card !min-h-[280px]">
            <div className="card-glare"></div>
            <div className="card-border"></div>
            <div className="card-inner">
              <div className="flex items-center gap-3 mb-3">
                <g.icon size={20} className="text-[var(--cyan-main)]" />
                <h3 className="text-[var(--fg-primary)] font-bold uppercase tracking-wide">{g.title}</h3>
              </div>
              <p className="text-[var(--fg-muted)] text-sm mb-5 min-h-[40px]">{g.desc}</p>
              <div className="flex flex-wrap gap-2">
                {g.skills.map(s => (
                  <span key={s} className="px-2.5 py-1 text-[0.7rem] font-bold uppercase tracking-wider text-[var(--fg-primary)] bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-md">
                    {s}
                  </span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function AiToolsSection() {
  const tools = [
    { title: "Faster Learning", icon: Zap },
    { title: "Smarter Debugging", icon: Wrench },
    { title: "Coding Productivity", icon: Code2 },
    { title: "Architecture Thinking", icon: BrainCircuit }
  ];

  return (
    <section id="ai-tools" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="04" pretitle="AI Tools" title="Using AI to learn faster, debug smarter, and build better." />
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-1/2 flex flex-col justify-center">
          <p className="text-[var(--fg-muted)] leading-relaxed text-[1.05rem] mb-6">
            I use AI tools as productivity partners to accelerate learning, reason through technical problems, explore architecture options, improve debugging, and support cleaner development workflows.
          </p>
          <div className="flex flex-wrap gap-3">
            {["ChatGPT", "GitHub Copilot", "Prompt Engineering", "AI-Assisted Debugging", "Architecture Brainstorming", "Code Explanation", "Documentation Support"].map(t => (
              <span key={t} className="px-4 py-1.5 text-[0.8rem] font-bold uppercase tracking-wider text-[var(--cyan-main)] bg-[var(--cyan-glow)] border border-[var(--cyan-main)] rounded-full">
                {t}
              </span>
            ))}
          </div>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          {tools.map((t, i) => (
            <div key={i} className="anime-card !min-h-[140px] !p-[1px]">
               <div className="card-border"></div>
               <div className="card-inner !p-5 flex flex-col items-center justify-center text-center gap-3">
                  <t.icon size={26} className="text-[var(--violet-main)]" />
                  <h4 className="text-[var(--fg-primary)] text-sm font-bold uppercase tracking-wider">{t.title}</h4>
               </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiMlJourneySection() {
  const paths = [
    { title: "Python for AI/ML", icon: Code },
    { title: "Machine Learning Fundamentals", icon: Network },
    { title: "Data Preprocessing", icon: Filter },
    { title: "Model Evaluation", icon: BarChart },
    { title: "AI in Enterprise Applications", icon: Building }
  ];

  return (
    <section id="ai-ml-journey" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="05" pretitle="Training Arc" title="Growing into AI/ML for career enhancement." />
      
      <div className="bg-[var(--card-bg)] border border-[var(--card-border)] rounded-3xl p-8 lg:p-10 relative overflow-hidden backdrop-blur-xl">
        <div className="absolute top-0 right-0 w-64 h-64 bg-[var(--violet-glow)] blur-[100px] rounded-full pointer-events-none"></div>
        <p className="text-[var(--fg-muted)] leading-relaxed text-[1.05rem] max-w-3xl mb-10 relative z-10">
          I am currently expanding into AI/ML to strengthen my career and build future-ready software solutions. My focus is on learning the foundations step by step and understanding how AI can be applied to real-world business and engineering problems.
        </p>
        
        <div className="flex flex-wrap gap-4 relative z-10">
          {paths.map((p, i) => (
            <div key={i} className="flex items-center gap-3 bg-[var(--glass-bg)] border border-[var(--glass-border)] px-5 py-3 rounded-xl">
              <p.icon size={18} className="text-[var(--violet-main)]" />
              <span className="text-[var(--fg-primary)] text-sm font-bold uppercase tracking-wider">{p.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function CertificationsSection() {
  const certs = [
    { title: "Oracle Java Certification", icon: Award, desc: "Oracle Certified Associate, Java SE 8 Programmer." },
    { title: "AWS Associate Certification", icon: Cloud, desc: "Amazon Web Services Certified Solutions Architect - Associate." }
  ];

  return (
    <section id="certifications" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="06" pretitle="Achievements Unlocked" title="Verified knowledge and expertise." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {certs.map((c, i) => (
          <div key={i} className="anime-card !min-h-[160px]">
            <div className="card-glare"></div>
            <div className="card-border"></div>
            <div className="card-inner flex items-center gap-6">
              <div className="w-16 h-16 shrink-0 bg-[var(--cyan-glow)] border border-[var(--cyan-main)]/30 rounded-2xl flex items-center justify-center text-[var(--cyan-main)]">
                <c.icon size={28} />
              </div>
              <div>
                <div className="inline-block px-2.5 py-1 text-[0.65rem] font-black uppercase tracking-widest bg-green-500/10 text-green-600 dark:text-green-400 border border-green-500/20 rounded-full mb-2">
                  Certified
                </div>
                <h3 className="text-[var(--fg-primary)] text-lg font-black tracking-wide mb-1">{c.title}</h3>
                <p className="text-[var(--fg-muted)] text-sm">{c.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="07" pretitle="Learning Path" title="Academic foundations." />
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="anime-card !min-h-[140px] !p-[1px]">
          <div className="card-border"></div>
          <div className="card-inner !p-6 flex items-center gap-5">
            <GraduationCap size={32} className="text-[var(--violet-main)]" />
            <div>
              <h3 className="text-[var(--fg-primary)] font-bold text-lg">Master of Science</h3>
              <p className="text-[var(--fg-muted)] uppercase tracking-wider text-sm mt-1">Auburn University</p>
            </div>
          </div>
        </div>
        <div className="anime-card !min-h-[140px] !p-[1px]">
          <div className="card-border"></div>
          <div className="card-inner !p-6 flex items-center gap-5">
            <Library size={32} className="text-[var(--cyan-main)]" />
            <div>
              <h3 className="text-[var(--fg-primary)] font-bold text-lg">Bachelor of Technology</h3>
              <p className="text-[var(--fg-muted)] uppercase tracking-wider text-sm mt-1">GITAM University</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LearningExperiencesSection() {
  const simulations = [
    {
      title: "Citi — Technology Software Development Simulation",
      desc: "Completed a job simulation involving hypothetical tasks to improve Citi’s loan management system and stock market risk reporting. Created a UML state diagram for the loan management process, researched machine learning approaches for credit risk assessment, and used Java to build an internal tool for visualizing stock market risk in real time.",
      skills: ["API Development", "Backend Development", "Data Visualization", "Frontend Development", "Java Programming", "Machine Learning", "Process Mapping", "Risk Assessment", "System Design", "Written Communication"],
      icon: Terminal,
      color: "cyan"
    },
    {
      title: "Wells Fargo — Software Engineering Simulation",
      desc: "Completed a software engineering simulation focused on building a system to manage financial portfolios. Analyzed system requirements, identified key data entities, created an entity relationship diagram, and implemented the ERD using IntelliJ with Java persistence concepts.",
      skills: ["Data Modeling", "Database Design", "Java Persistence", "Java Programming", "Spring Framework", "Systems Design"],
      icon: Database,
      color: "violet"
    },
    {
      title: "JPMorgan Chase & Co. — Software Engineering Simulation",
      desc: "Completed a software engineering simulation using Spring Boot, Kafka, REST APIs, and database persistence. Integrated Kafka into a Spring Boot microservice, implemented transaction validation and persistence with Spring Data JPA and H2, connected to an external REST Incentive API, developed a balance query REST endpoint, and verified system behavior through Maven tests and debugging.",
      skills: ["Spring Boot", "Kafka", "Message Queuing", "REST API", "Spring Framework", "SQL Database", "Java Programming", "Build Tools", "Spring Data JPA", "Maven"],
      icon: Server,
      color: "cyan"
    }
  ];

  return (
    <section id="learning-experiences" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="08" pretitle="Learning Experiences" title="Virtual simulations and internship-based learning." />
      
      <div className="flex flex-col gap-8">
        
        {/* Virtual Job Simulations Card */}
        <div className="anime-card !p-[1px] w-full">
          <div className="card-glare"></div>
          <div className="card-border"></div>
          <div className="card-inner flex flex-col p-6 lg:p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[var(--cyan-glow)] border border-[var(--cyan-main)]/30 flex items-center justify-center text-[var(--cyan-main)] shrink-0 shadow-[0_0_15px_var(--cyan-glow)]">
                <Laptop size={28} />
              </div>
              <h3 className="text-2xl font-black text-[var(--fg-primary)] tracking-wide">Virtual Job Simulations</h3>
            </div>
            
            <p className="text-[var(--fg-muted)] leading-relaxed mb-8 text-base">
              Completed Forage virtual job simulations to strengthen practical understanding of enterprise software engineering, financial systems, backend development, system design, and real-world problem-solving workflows.
            </p>
            
            <div className="grid grid-cols-1 gap-6">
              {simulations.map((sim, i) => (
                <details key={i} className="group flex flex-col bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-2xl relative overflow-hidden transition-all duration-300 open:pb-6 hover:bg-[var(--card-bg-hover)]">
                  <summary className="flex sm:items-center justify-between p-6 cursor-pointer list-none [&::-webkit-details-marker]:hidden outline-none">
                    <div className={`absolute top-0 left-0 w-1 h-full bg-[var(--${sim.color}-main)] opacity-50 group-hover:opacity-100 transition-opacity`}></div>
                    
                    <div className="flex items-start gap-4">
                      <div className={`mt-1 text-[var(--${sim.color}-main)]`}>
                        <sim.icon size={22} />
                      </div>
                      <div>
                        <h4 className="text-lg font-bold text-[var(--fg-primary)] tracking-wide leading-tight mb-2 pr-4">{sim.title}</h4>
                        <div className="inline-block px-2.5 py-1 text-[0.6rem] font-black uppercase tracking-widest bg-[var(--cyan-glow)] text-[var(--cyan-main)] border border-[var(--cyan-main)]/30 rounded-full">
                          Forage Simulation
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-[var(--fg-muted)] group-open:rotate-180 transition-transform duration-300 shrink-0 mt-1 sm:mt-0">
                      <ChevronDown size={24} />
                    </div>
                  </summary>
                  
                  <div className="px-6 pt-2 pb-0 mt-2 opacity-50 group-open:opacity-100 transition-opacity duration-300 border-t border-[var(--glass-border)] pt-4 mx-6">
                    <p className="text-[var(--fg-muted)] text-sm leading-relaxed mb-5">
                      {sim.desc}
                    </p>
                    
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {sim.skills.map((skill, idx) => (
                        <span key={idx} className="px-2.5 py-1 text-[0.7rem] font-bold tracking-wider text-[var(--fg-primary)] bg-[var(--glass-bg)] border border-[var(--glass-border)] rounded-md opacity-80 hover:opacity-100 transition-opacity">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>

        {/* Internship Experience Card */}
        <div className="anime-card !p-[1px] w-full">
          <div className="card-glare"></div>
          <div className="card-border"></div>
          <div className="card-inner flex flex-col p-6 lg:p-10">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 rounded-2xl bg-[var(--violet-glow)] border border-[var(--violet-main)]/30 flex items-center justify-center text-[var(--violet-main)] shrink-0 shadow-[0_0_15px_var(--violet-glow)]">
                <Briefcase size={28} />
              </div>
              <h3 className="text-2xl font-black text-[var(--fg-primary)] tracking-wide">Internship Experience</h3>
            </div>
            
            <p className="text-[var(--fg-muted)] leading-relaxed mb-8 text-base">
              Completed internship-based learning experiences focused on understanding enterprise operations, technical workflows, and practical exposure to organizational environments.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {["NTPC Internship", "BSNL Internship"].map((item, i) => (
                <div key={i} className="flex items-center gap-4 bg-[var(--glass-bg)] border border-[var(--glass-border)] p-5 rounded-2xl">
                  <div className="w-10 h-10 rounded-xl bg-[var(--violet-glow)] border border-[var(--violet-main)]/20 flex items-center justify-center text-[var(--violet-main)] shrink-0">
                    <Building size={20} />
                  </div>
                  <span className="text-[var(--fg-primary)] font-bold tracking-wide text-lg">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export function BeyondCodeSection() {
  const interests = [
    { title: "Travel", icon: Compass },
    { title: "Food Exploration", icon: Coffee },
    { title: "Waterfalls", icon: Map },
    { title: "Trekking", icon: Mountain },
    { title: "Forests", icon: TreePine },
    { title: "Countries Lived: India, Australia, USA", icon: Globe }
  ];

  return (
    <section id="beyond-code" className="mt-20 w-full max-w-6xl mx-auto">
      <SectionHeading number="09" pretitle="Beyond Code" title="Nature, travel, food, and quiet exploration." />
      
      <div className="flex flex-col lg:flex-row gap-10">
        <div className="lg:w-1/2">
          <p className="text-[var(--fg-muted)] leading-relaxed text-[1.05rem] mb-6">
            Outside technology, I enjoy travel, exploring different foods, and spending time in nature. Waterfalls, trekking trails, forests, and peaceful outdoor places help me recharge and think clearly. I have lived in India, Australia, and the USA, which has shaped my adaptability and curiosity.
          </p>
        </div>
        <div className="lg:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {interests.map((item, i) => (
            <div key={i} className="flex items-center gap-3 bg-[var(--glass-bg)] border border-[var(--glass-border)] px-4 py-3 rounded-xl">
              <item.icon size={18} className="text-[var(--cyan-main)]" />
              <span className="text-[var(--fg-primary)] text-sm font-bold uppercase tracking-wider">{item.title}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section id="contact" className="mt-20 mb-20 w-full max-w-6xl mx-auto text-center">
      <SectionHeading number="10" pretitle="Contact Portal" title="Let’s connect." />
      
      <div className="flex flex-col sm:flex-row justify-center items-center gap-6 mt-8">
        <a href="mailto:kolukuluri.sahi9@gmail.com" className="anime-card !min-h-[120px] w-full sm:w-auto min-w-[280px] !p-[1px] hover:-translate-y-2 transition-transform">
          <div className="card-border"></div>
          <div className="card-inner flex flex-col items-center justify-center gap-3 !p-6">
            <Mail size={28} className="text-[var(--cyan-main)]" />
            <h3 className="text-[var(--fg-primary)] font-bold tracking-wider uppercase text-sm">Email</h3>
            <span className="text-[var(--fg-muted)] text-xs">kolukuluri.sahi9@gmail.com</span>
          </div>
        </a>
        <a href="https://www.linkedin.com/in/skolukuluri" target="_blank" rel="noopener noreferrer" className="anime-card !min-h-[120px] w-full sm:w-auto min-w-[280px] !p-[1px] hover:-translate-y-2 transition-transform">
          <div className="card-border"></div>
          <div className="card-inner flex flex-col items-center justify-center gap-3 !p-6">
            <Link size={28} className="text-[var(--violet-main)]" />
            <h3 className="text-[var(--fg-primary)] font-bold tracking-wider uppercase text-sm">LinkedIn</h3>
            <span className="text-[var(--fg-muted)] text-xs">/in/skolukuluri</span>
          </div>
        </a>
        <a href="https://github.com/kolukulurisahi7" target="_blank" rel="noopener noreferrer" className="anime-card !min-h-[120px] w-full sm:w-auto min-w-[280px] !p-[1px] hover:-translate-y-2 transition-transform">
          <div className="card-border"></div>
          <div className="card-inner flex flex-col items-center justify-center gap-3 !p-6">
            <GitBranch size={28} className="text-[var(--fg-primary)]" />
            <h3 className="text-[var(--fg-primary)] font-bold tracking-wider uppercase text-sm">GitHub</h3>
            <span className="text-[var(--fg-muted)] text-xs">kolukulurisahi7</span>
          </div>
        </a>
      </div>
      
      <div className="mt-12">
        <a href="mailto:kolukuluri.sahi9@gmail.com" className="cta-primary inline-flex items-center gap-3 !px-10 !py-4 text-lg">
          <Send size={18} />
          <span>Let's Connect</span>
        </a>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="w-full border-t border-[var(--glass-border)] bg-[var(--bg-surface)] backdrop-blur-md py-10 mt-20 text-center">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-[var(--fg-primary)] font-black text-xl mb-3 tracking-wider">
          <span className="text-[var(--cyan-main)]">Sahi &gt;</span> <span className="text-[var(--violet-main)]">Kolukuluri</span>
        </div>
        <p className="text-[var(--fg-muted)] text-sm uppercase tracking-widest mb-6">Sahi Kolukuluri © 2026</p>
        <p className="text-[var(--fg-muted)]/60 text-xs">
          Built with Next.js, Tailwind CSS, and a continuous learning mindset.
        </p>
      </div>
    </footer>
  );
}
