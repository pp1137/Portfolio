import { useState } from "react";
type IconName = "arrow" | "mail" | "github" | "linkedin" | "whatsapp" | "spark" | "code" | "chevron" | "check" | "pin" | "menu" | "close";
function Icon({
  name,
  className = "h-4 w-4"
}: {
  name: IconName;
  className?: string;
}) {
  const common = {
    className,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const
  };
  const paths: Record<IconName, React.ReactNode> = {
    arrow: <><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    github: <><path d="M9 19c-4.3 1.4-4.3-2.5-6-3" /><path d="M15 21v-3.5c0-1 .1-1.5-.5-2 3.3-.4 6.5-1.6 6.5-7A5.4 5.4 0 0 0 19.5 5 5 5 0 0 0 19.4 1S18.2.6 15 3a13.4 13.4 0 0 0-6 0C5.8.6 4.6 1 4.6 1A5 5 0 0 0 4.5 5 5.4 5.4 0 0 0 3 8.5c0 5.4 3.2 6.6 6.5 7-.6.5-.6 1.2-.5 2V21" /></>,
    linkedin: <><path d="M4 9v11" /><path d="M4 5v.01" /><path d="M9 20v-6.2c0-2.1 1.1-3.4 3-3.4s3 1.3 3 3.4V20" /><path d="M9 11v9" /><path d="M15 14v-1.2c0-2.1 1.1-3.4 3-3.4s3 1.3 3 3.4V20" /></>,
    whatsapp: <><path d="M20.5 11.7a8.7 8.7 0 0 1-12.9 7.6L3 20l.8-4.4a8.7 8.7 0 1 1 16.7-3.9Z" /><path d="M8.5 8.2c.2-.5.4-.5.7-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4-.1.6l-.5.6c-.2.2-.2.4 0 .6.5.8 1.2 1.5 2 2 .2.1.4.1.6-.1l.7-.8c.2-.2.4-.2.6-.1l1.6.8c.2.1.4.3.4.5 0 .3-.2 1-.7 1.4-.5.5-1.2.7-1.9.5-1-.2-2.3-.8-3.6-2-1.1-1-1.9-2.3-2.1-3.2-.2-.9.1-1.7.6-2.4Z" /></>,
    spark: <><path d="m12 3 1.7 5.3L19 10l-5.3 1.7L12 17l-1.7-5.3L5 10l5.3-1.7L12 3Z" /><path d="m19 16 .8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16Z" /></>,
    code: <><path d="m8 8-4 4 4 4" /><path d="m16 8 4 4-4 4" /><path d="m14 4-4 16" /></>,
    chevron: <path d="m7 10 5 5 5-5" />,
    check: <path d="m5 12 4 4L19 6" />,
    pin: <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    menu: <><path d="M4 7h16" /><path d="M4 12h16" /><path d="M4 17h16" /></>,
    close: <><path d="m18 6-12 12" /><path d="m6 6 12 12" /></>
  };
  return <svg {...common}>{paths[name]}</svg>;
}
const gmailHref = "https://mail.google.com/mail/?view=cm&fs=1&to=prashantpadhariya124@gmail.com";
const whatsappHref = "https://wa.me/919276208548";
const whatsappNumber = "+91 92762 08548";
const navLinks = [{
  label: "About",
  href: "#about"
}, {
  label: "Expertise",
  href: "#expertise"
}, {
  label: "Projects",
  href: "#projects"
}, {
  label: "Experience",
  href: "#experience"
}, {
  label: "For clients",
  href: "/Portfolio/clients/"
}];
const expertise = [{
  title: "Mobile engineering",
  icon: "01",
  description: "Cross-platform experiences and native integrations for Android and iOS.",
  tags: ["React Native", "TypeScript", "Kotlin", "Java", "React.js"]
}, {
  title: "Fintech & product",
  icon: "02",
  description: "Product-focused development across payments, subscriptions, wallets and connected services.",
  tags: ["Payments", "UPI", "Stripe", "Subscriptions", "REST APIs"]
}, {
  title: "Real-time communication",
  icon: "03",
  description: "Calling and collaboration experiences built around real-time media and signalling.",
  tags: ["VoIP", "SIP.js", "WebRTC", "Ant Media", "FCM"]
}, {
  title: "Quality & delivery",
  icon: "04",
  description: "Reliable delivery practices from architecture and testing through production releases.",
  tags: ["Jest", "Detox", "Appium", "CI/CD", "Git"]
}];
const projects = [{
  number: "01",
  category: "FINTECH / SECURITY",
  title: "QVPN — VPN & Web Portal",
  description: "WireGuard-powered Android VPN application, React web portal and Telegram Mini App supported by a Spring Boot microservices backend.",
  stack: ["Kotlin", "WireGuard", "React.js", "Spring Boot"],
  featured: true
}, {
  number: "02",
  category: "COMMUNICATIONS",
  title: "Fonimo UC",
  description: "VoIP application with outbound calling, conference, transfer, hold, mute, call recording and Firebase push notifications.",
  stack: ["React Native", "TypeScript", "SIP.js"]
}, {
  number: "03",
  category: "UNIFIED COMMUNICATIONS",
  title: "Conexo WOP",
  description: "Cross-platform collaboration experience with chat, group chat, audio/video calling and a flexible calling interface.",
  stack: ["React Native", "Redux", "SIP.js"]
}, {
  number: "04",
  category: "REAL-TIME VIDEO",
  title: "Video Conferencing",
  description: "Multi-party video conferencing experience built for reliable live audio and video sessions.",
  stack: ["React Native", "WebRTC", "Ant Media"]
}, {
  number: "05",
  category: "ENTERPRISE",
  title: "Wazo Mobile",
  description: "Enterprise communication app supporting audio/video calls, multiple simultaneous calls, chat and global server support.",
  stack: ["React Native", "TypeScript"]
}, {
  number: "06",
  category: "BUSINESS APPLICATIONS",
  title: "Ankabut Customer & Agent",
  description: "Connected customer and agent applications with calls, fingerprint authentication, digital signatures and REST-backed workflows.",
  stack: ["React Native", "React.js", "WebRTC", "Spring Boot"]
}, {
  number: "07",
  category: "COMMERCE",
  title: "Food Ordering App",
  description: "Mobile ordering experience covering menus, payments, order management and subscription features.",
  stack: ["React Native", "JavaScript", "Payments"]
}, {
  number: "08",
  category: "HEALTHCARE",
  title: "Doctor Appointment App",
  description: "Doctor and patient applications for scheduling, approval workflows, notifications and payments.",
  stack: ["React Native", "JavaScript"]
}, {
  number: "09",
  category: "NATIVE ANDROID",
  title: "ELECTRA Ventilator Monitor",
  description: "Android application connected to a ventilator over USB to monitor oxygen level and heart rate.",
  stack: ["Java", "Android", "USB"]
}];
const experience = [{
  period: "DEC 2025 — SEP 2026",
  role: "Senior React Native Developer (Full Stack)",
  company: "Block Stack Pvt. Ltd.",
  description: "Built and maintained cross-platform mobile and web applications with React Native, React.js and TypeScript; contributed across feature delivery, testing and releases."
}, {
  period: "MAY 2019 — DEC 2025",
  role: "Senior Software Engineer",
  company: "Inextrix Technology Pvt. Ltd.",
  description: "Delivered mobile communication products, VoIP/SIP/WebRTC features, video conferencing and business applications; contributed to POCs, estimation and client communication."
}, {
  period: "NOV 2018 — APR 2019",
  role: "Intern",
  company: "Maxgen Technology Pvt. Ltd.",
  description: "Early-career software development experience."
}];
const skills = ["React Native", "TypeScript", "JavaScript", "Kotlin", "Java", "React.js", "Redux", "Android SDK", "REST APIs", "Firebase", "WebRTC", "VoIP", "SIP.js", "Ant Media", "WireGuard", "Jest", "Detox", "Appium", "Gradle", "GitHub Actions"];
function SectionHeading({
  eyebrow,
  title,
  description,
  number
}: {
  eyebrow: string;
  title: string;
  description?: string;
  number: string;
}) {
  return <div className="mb-10 flex flex-col justify-between gap-5 md:mb-14 md:flex-row md:items-end">
      <div><div className="mb-3 flex items-center gap-3 text-xs font-bold uppercase tracking-[.22em] text-blue-600"><span>{number}</span><span className="h-px w-8 bg-blue-300" />{eyebrow}</div><h2 className="max-w-2xl text-3xl font-semibold tracking-[-.045em] text-slate-950 sm:text-4xl lg:text-5xl">{title}</h2></div>
      {description ? <p className="max-w-md text-sm leading-7 text-slate-500">{description}</p> : null}
    </div>;
}
function ProjectCard({
  project
}: {
  project: typeof projects[number];
}) {
  return <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border p-6 transition duration-300 hover:-translate-y-1 hover:shadow-xl sm:p-7 ${project.featured ? "border-blue-200 bg-gradient-to-br from-blue-50 to-white shadow-lg shadow-blue-950/5" : "border-slate-200 bg-white hover:border-blue-200"}`}>
      <div className="mb-7 flex items-center justify-between gap-4"><span className="font-mono text-xs font-semibold tracking-widest text-blue-600">{project.number} / 09</span><span className="rounded-full border border-slate-200 bg-white/80 px-3 py-1.5 text-[9px] font-bold tracking-[.14em] text-slate-500">{project.category}</span></div>
      <h3 className="mb-3 text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3>
      <p className="mb-7 flex-1 text-sm leading-7 text-slate-500">{project.description}</p>
      <div className="flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-600">{tag}</span>)}</div>
      <div className="pointer-events-none absolute -bottom-14 -right-10 h-36 w-36 rounded-full bg-blue-500/5 blur-2xl transition group-hover:bg-blue-500/10" />
    </article>;
}
const HiringPortfolio = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [showAllProjects, setShowAllProjects] = useState(false);
  const visibleProjects = showAllProjects ? projects : projects.slice(0, 6);
  return <div className="min-h-screen bg-[#f7f9fc] font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-950">
      <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071a34]/95 text-white shadow-lg shadow-slate-950/10 backdrop-blur-xl">
        <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
          <a href="/Portfolio/" className="flex items-center gap-3" aria-label="Portfolio home">
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-sm font-black tracking-tight text-blue-100">PP</span>
            <span className="text-sm font-bold tracking-tight sm:text-base">Prashant Padhariya<span className="text-blue-400">.</span><span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[.2em] text-slate-400">Mobile & Fintech Engineering</span></span>
          </a>
          <nav className="hidden items-center gap-8 md:flex" aria-label="Main navigation">
            {navLinks.map(item => <a key={item.href} href={item.href} className="text-xs font-semibold text-slate-300 transition hover:text-blue-300">{item.label}</a>)}
            <a href="#contact" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-400">Let’s talk <Icon name="arrow" /></a>
          </nav>
          <button className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close menu" : "Open menu"}><Icon name={menuOpen ? "close" : "menu"} className="h-5 w-5" /></button>
        </div>
        {menuOpen ? <nav className="border-t border-white/10 bg-[#071a34] px-5 py-4 md:hidden">{navLinks.map(item => <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-3 text-sm text-slate-200 hover:bg-white/5">{item.label}</a>)}<a href="#contact" onClick={() => setMenuOpen(false)} className="mt-2 block rounded-lg bg-blue-500 px-3 py-3 text-center text-sm font-bold">Let’s talk</a></nav> : null}
      </header>

      <main id="top">
        <section className="relative isolate overflow-hidden bg-[#071a34] text-white">
          <div className="absolute inset-0 -z-10 opacity-30" style={{
          backgroundImage: "linear-gradient(rgba(148,163,184,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.10) 1px, transparent 1px)",
          backgroundSize: "54px 54px"
        }} />
          <div className="absolute -right-48 -top-48 -z-10 h-[620px] w-[620px] rounded-full border border-blue-300/10 shadow-[0_0_0_70px_rgba(59,130,246,.035),0_0_0_140px_rgba(59,130,246,.025)]" />
          <div className="absolute -bottom-72 left-[-10rem] -z-10 h-[540px] w-[540px] rounded-full bg-blue-600/15 blur-3xl" />
          <div className="mx-auto grid max-w-7xl gap-12 px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:grid-cols-[1.3fr_.7fr] lg:items-center lg:gap-20 lg:px-12 lg:pb-32">
            <div>
              <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-blue-200"><span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_5px_rgba(52,211,153,.12)]" /> Senior Software Engineer · For companies · Ahmedabad, India</div>
              <h1 className="max-w-4xl text-5xl font-semibold leading-[1.02] tracking-[-.065em] sm:text-6xl lg:text-7xl xl:text-[86px]">Building digital products with <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-cyan-300 bg-clip-text text-transparent">purpose.</span></h1>
              <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">I’m Prashant — a Senior React Native and Full Stack Mobile Developer with 7+ years of experience across <span className="font-semibold text-white">Fintech, mobile applications and real-time communication.</span></p>
              <div className="mt-9 flex flex-wrap items-center gap-3">
                <a href={gmailHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-blue-500 px-6 py-4 text-sm font-bold text-white shadow-xl shadow-blue-950/30 transition hover:-translate-y-0.5 hover:bg-blue-400"><Icon name="mail" /> Contact me <Icon name="arrow" /></a>
                <a href="https://linkedin.com/in/prashant-p-a84100106" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-slate-100 transition hover:border-blue-300/60 hover:bg-white/5"><Icon name="linkedin" /> LinkedIn</a>
                <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-emerald-300/30 bg-emerald-400/10 px-6 py-4 text-sm font-semibold text-emerald-100 transition hover:bg-emerald-400/20"><Icon name="whatsapp" /> WhatsApp</a>
                <a href="https://github.com/pp1137" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-slate-100 transition hover:border-blue-300/60 hover:bg-white/5"><Icon name="github" /> GitHub</a>
              </div>
              <div className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs text-slate-400"><span className="inline-flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-blue-300" /> Ahmedabad, India</span><span>Open to remote opportunities</span><span>7+ years experience</span></div>
            </div>
            <div className="relative mx-auto w-full max-w-md lg:mr-0">
              <div className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-blue-500/30 to-cyan-300/5 blur-2xl" />
              <div className="relative rounded-[2rem] border border-white/15 bg-white/[.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9">
                <div className="flex items-center justify-between"><span className="text-[10px] font-bold uppercase tracking-[.22em] text-blue-200">Professional snapshot</span><Icon name="spark" className="h-5 w-5 text-blue-300" /></div>
                <div className="mt-8 flex items-center gap-4"><div className="grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-blue-300 to-cyan-300 text-xl font-black tracking-tight text-[#082346] shadow-lg shadow-blue-950/20">PP</div><div><div className="text-lg font-semibold tracking-tight">Prashant Padhariya</div><div className="mt-1 text-xs text-slate-400">Senior Software Engineer</div></div></div>
                <div className="my-7 h-px bg-white/10" />
                {[["Experience", "7+ years"], ["Speciality", "Fintech · Mobile · VoIP"], ["Platforms", "Android · iOS · Web"], ["Core stack", "React Native · Kotlin · TS"]].map(([label, value]) => <div key={label} className="flex items-center justify-between gap-3 border-b border-white/10 py-4 last:border-0"><span className="text-xs text-slate-400">{label}</span><span className="text-right text-xs font-semibold text-white">{value}</span></div>)}
                <div className="mt-7 rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4"><div className="text-[10px] font-bold uppercase tracking-[.18em] text-blue-200">What I enjoy building</div><p className="mt-2 text-sm leading-6 text-slate-200">Useful, secure and intuitive products that connect people, services and technology.</p></div>
              </div>
              <div className="absolute -bottom-6 -left-7 hidden rounded-2xl border border-slate-200 bg-white px-5 py-4 text-slate-900 shadow-2xl sm:block"><div className="text-[10px] font-bold uppercase tracking-[.15em] text-slate-400">Speciality</div><div className="mt-1 text-sm font-bold">Fintech + Mobile</div></div>
            </div>
          </div>
          <div className="border-t border-white/10 bg-white/[.025]"><div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-7 sm:grid-cols-4 sm:px-8 lg:px-12">{[["7+", "Years of experience"], ["09", "Project highlights"], ["03", "Core platforms"], ["04", "Speciality areas"]].map(([n, l]) => <div key={l}><div className="text-3xl font-semibold tracking-tight text-white">{n}</div><div className="mt-1 text-[10px] font-semibold uppercase tracking-[.15em] text-slate-400">{l}</div></div>)}</div></div>
        </section>

        <section id="about" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading number="01" eyebrow="A little about me" title="Technology is the tool. Impact is the goal." description="A hands-on engineer who enjoys turning product requirements into dependable experiences — from first prototype to production." />
            <div className="grid gap-6 lg:grid-cols-[1.1fr_.9fr]">
              <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm sm:p-10">
                <p className="text-lg leading-8 text-slate-700">I’m a <strong className="font-semibold text-slate-950">Full Stack Mobile Developer</strong> with 7+ years of experience building cross-platform and native applications using React Native, React.js, Android Kotlin/Java and TypeScript.</p>
                <p className="mt-5 text-sm leading-8 text-slate-500">My work spans Fintech and product-focused applications, VoIP and unified communications, real-time video, VPN, commerce and healthcare. I enjoy solving complex integration problems, improving app reliability and collaborating with teams to ship meaningful products.</p>
                <div className="mt-8 flex flex-wrap gap-2">{["Product-minded", "Hands-on problem solver", "End-to-end delivery", "Team collaboration"].map(item => <span key={item} className="rounded-full bg-blue-50 px-4 py-2 text-xs font-semibold text-blue-700">{item}</span>)}</div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
                {[["01", "Build", "Create scalable mobile experiences for real product needs."], ["02", "Integrate", "Connect native capabilities, APIs, media and payment services."], ["03", "Deliver", "Test, debug, optimize and release with confidence."]].map(([n, title, desc]) => <div key={n} className="flex gap-5 rounded-3xl border border-slate-200 bg-white p-6"><span className="font-mono text-xs font-bold text-blue-600">{n}</span><div><h3 className="font-semibold text-slate-950">{title}</h3><p className="mt-1 text-sm leading-6 text-slate-500">{desc}</p></div></div>)}
              </div>
            </div>
          </div>
        </section>

        <section id="expertise" className="scroll-mt-24 bg-[#eef4fc] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading number="02" eyebrow="What I work with" title="Expertise across the product lifecycle." description="A mix of mobile engineering, fintech-oriented product work, real-time systems and practical delivery tools." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {expertise.map(item => <article key={item.icon} className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-xl"><div className="mb-7 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-600/20">{item.icon}</div><h3 className="text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3><p className="mt-3 min-h-[78px] text-sm leading-6 text-slate-500">{item.description}</p><div className="mt-5 flex flex-wrap gap-2">{item.tags.map(tag => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-600">{tag}</span>)}</div></article>)}
            </div>
            <div className="mt-6 rounded-3xl border border-blue-200 bg-white p-6 sm:p-8"><div className="mb-5 text-xs font-bold uppercase tracking-[.18em] text-blue-700">Technical toolkit</div><div className="flex flex-wrap gap-2">{skills.map(skill => <span key={skill} className="rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-medium text-slate-600">{skill}</span>)}</div></div>
          </div>
        </section>

        <section id="projects" className="scroll-mt-24 py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading number="03" eyebrow="Selected work" title="Projects built around real problems." description="A selection of applications and product experiences from my professional journey. Some projects were delivered for employers or clients." />
            <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{visibleProjects.map(project => <ProjectCard key={project.number} project={project} />)}</div>
            <div className="mt-9 flex justify-center"><button onClick={() => setShowAllProjects(!showAllProjects)} className="inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white px-6 py-3 text-xs font-bold text-slate-700 shadow-sm transition hover:border-blue-400 hover:text-blue-700">{showAllProjects ? "Show fewer projects" : "View all 9 projects"}<Icon name="chevron" className={`h-4 w-4 transition ${showAllProjects ? "rotate-180" : ""}`} /></button></div>
            <p className="mt-7 text-center text-xs leading-6 text-slate-400">Project summaries are presented for portfolio purposes. Proprietary source code, client data and non-public assets are not shared.</p>
          </div>
        </section>

        <section id="experience" className="scroll-mt-24 bg-[#eef4fc] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading number="04" eyebrow="Career journey" title="Experience that keeps moving forward." description="Progressive experience across mobile product development, communication platforms and fintech technology." />
            <div className="relative mx-auto max-w-4xl">
              <div className="absolute bottom-8 left-[7px] top-3 w-px bg-blue-200 sm:left-[111px]" />
              <div className="space-y-5">{experience.map(item => <article key={item.company} className="relative grid gap-3 pl-9 sm:grid-cols-[112px_1fr] sm:gap-8 sm:pl-0"><span className="absolute left-0 top-2 h-4 w-4 rounded-full border-[4px] border-blue-500 bg-white shadow sm:left-[104px]" /><div className="pt-1 font-mono text-[10px] font-bold tracking-wide text-blue-700">{item.period}</div><div className="rounded-3xl border border-blue-100 bg-white p-6 shadow-sm sm:p-7"><div className="flex flex-wrap items-start justify-between gap-3"><div><h3 className="text-lg font-semibold tracking-tight text-slate-950">{item.role}</h3><div className="mt-1 text-sm font-semibold text-blue-700">{item.company}</div></div></div><p className="mt-4 text-sm leading-7 text-slate-500">{item.description}</p></div></article>)}</div>
            </div>
          </div>
        </section>

        <section id="education" className="py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
            <SectionHeading number="05" eyebrow="Beyond the code" title="Education & recognition." />
            <div className="grid gap-4 md:grid-cols-2">
              <article className="rounded-3xl border border-slate-200 bg-white p-7"><div className="text-xs font-bold uppercase tracking-[.17em] text-blue-600">2015 — 2018</div><h3 className="mt-4 text-lg font-semibold text-slate-950">Bachelor of Engineering · Computer Science</h3><p className="mt-2 text-sm leading-6 text-slate-500">Minor in Mathematics<br />Government Engineering College, Modasa</p><div className="mt-5 inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">CGPA 7.0</div></article>
              <article className="rounded-3xl border border-slate-200 bg-white p-7"><div className="text-xs font-bold uppercase tracking-[.17em] text-blue-600">2012 — 2015</div><h3 className="mt-4 text-lg font-semibold text-slate-950">Diploma · Computer Engineering</h3><p className="mt-2 text-sm leading-6 text-slate-500">Government Polytechnic, Gandhinagar</p><div className="mt-5 inline-flex rounded-full bg-blue-50 px-3 py-1.5 text-xs font-bold text-blue-700">CGPA 8.5</div></article>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">{["Tech Innovator Award", "Long-Term Association Award", "Udemy · React Native", "Udemy · Flutter"].map(award => <span key={award} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2.5 text-xs font-semibold text-slate-600"><Icon name="spark" className="h-3.5 w-3.5 text-blue-500" />{award}</span>)}</div>
          </div>
        </section>

        <section id="contact" className="scroll-mt-24 px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#071a34] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
            <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full border border-blue-300/15 shadow-[0_0_0_55px_rgba(59,130,246,.04),0_0_0_110px_rgba(59,130,246,.025)]" />
            <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
              <div><div className="mb-4 text-xs font-bold uppercase tracking-[.22em] text-blue-300">06 / Get in touch</div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">Have a product to build? Let’s connect.</h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">Open to conversations about Senior React Native, Mobile Application and Full Stack Mobile opportunities, including fintech and product engineering roles.</p><div className="mt-6 flex items-center gap-2 text-xs text-slate-400"><Icon name="pin" className="h-4 w-4 text-blue-300" /> Ahmedabad, India · Open to remote roles</div></div>
              <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href={gmailHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-400"><Icon name="mail" /> Email me <Icon name="arrow" /></a><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400"><Icon name="whatsapp" /> WhatsApp · {whatsappNumber}</a><a href="https://linkedin.com/in/prashant-p-a84100106" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/5"><Icon name="linkedin" /> Connect on LinkedIn</a></div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12"><div><div className="text-sm font-bold tracking-tight text-slate-900">Prashant Padhariya<span className="text-blue-600">.</span></div><div className="mt-1 text-[10px] text-slate-400">Senior Software Engineer · Fintech · Mobile Engineering</div></div><div className="flex items-center gap-5"><a href="https://github.com/pp1137" target="_blank" rel="noreferrer" aria-label="GitHub" className="text-slate-400 transition hover:text-blue-600"><Icon name="github" className="h-5 w-5" /></a><a href={whatsappHref} target="_blank" rel="noreferrer" aria-label="WhatsApp" className="text-slate-400 transition hover:text-emerald-600"><Icon name="whatsapp" className="h-5 w-5" /></a><a href="https://linkedin.com/in/prashant-p-a84100106" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="text-slate-400 transition hover:text-blue-600"><Icon name="linkedin" className="h-5 w-5" /></a><a href={gmailHref} target="_blank" rel="noreferrer" aria-label="Email" className="text-slate-400 transition hover:text-blue-600"><Icon name="mail" className="h-5 w-5" /></a></div><div className="text-[10px] text-slate-400">© {new Date().getFullYear()} Prashant Padhariya</div></div>
      </footer>
    </div>;
};

const hiringHref = "/Portfolio/hiring/";
const clientsHref = "/Portfolio/clients/";
const portfolioHomeHref = "/Portfolio/";

function PortfolioHeader({ audience }: { audience: "clients" | "home" }) {
  return <header className="sticky top-0 z-50 border-b border-white/10 bg-[#071a34]/95 text-white shadow-lg shadow-slate-950/10 backdrop-blur-xl">
    <div className="mx-auto flex h-[76px] max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-12">
      <a href={portfolioHomeHref} className="flex items-center gap-3" aria-label="Portfolio home">
        <span className="grid h-10 w-10 place-items-center rounded-xl border border-blue-300/30 bg-blue-500/20 text-sm font-black tracking-tight text-blue-100">PP</span>
        <span className="text-sm font-bold tracking-tight sm:text-base">Prashant Padhariya<span className="text-blue-400">.</span><span className="mt-0.5 block text-[9px] font-medium uppercase tracking-[.2em] text-slate-400">Mobile & Fintech Engineering</span></span>
      </a>
      <nav className="hidden items-center gap-5 md:flex" aria-label="Audience navigation">
        <a href={hiringHref} className={audience === "home" ? "text-xs font-semibold text-slate-300 transition hover:text-blue-300" : "text-xs font-semibold text-slate-300 transition hover:text-blue-300"}>For companies</a>
        <a href={clientsHref} className="text-xs font-semibold text-slate-300 transition hover:text-blue-300">For clients</a>
        <a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-blue-500 px-5 py-3 text-xs font-bold text-white transition hover:bg-blue-400">Let’s talk <Icon name="arrow" /></a>
      </nav>
      <div className="flex items-center gap-2 md:hidden">
        <a href={audience === "clients" ? hiringHref : clientsHref} className="rounded-full border border-white/20 px-3 py-2 text-[11px] font-semibold text-white">{audience === "clients" ? "Companies" : "Clients"}</a>
      </div>
    </div>
  </header>;
}

function AudienceLanding() {
  return <div className="min-h-screen bg-[#f7f9fc] font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-950">
    <PortfolioHeader audience="home" />
    <main>
      <section className="relative isolate overflow-hidden bg-[#071a34] text-white">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.10) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
        <div className="absolute -right-40 -top-44 -z-10 h-[560px] w-[560px] rounded-full border border-blue-300/10 shadow-[0_0_0_70px_rgba(59,130,246,.035),0_0_0_140px_rgba(59,130,246,.025)]" />
        <div className="mx-auto max-w-7xl px-5 pb-16 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:px-12">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-blue-200"><span className="h-2 w-2 rounded-full bg-emerald-400" /> Personal portfolio · Ahmedabad, India</div>
            <h1 className="text-5xl font-semibold leading-[1.03] tracking-[-.065em] sm:text-6xl lg:text-7xl">One portfolio. <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-cyan-300 bg-clip-text text-transparent">Two ways</span> to connect.</h1>
            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">I’m Prashant, a Senior React Native and Full Stack Mobile Developer with 7+ years of experience across fintech, mobile applications and real-time communication. Choose the view that matches what you’re looking for.</p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl gap-5 md:grid-cols-2">
            <a href={hiringHref} className="group rounded-[2rem] border border-blue-300/25 bg-white/[.07] p-7 text-left shadow-2xl shadow-black/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-blue-200/60 hover:bg-white/[.11] sm:p-9">
              <div className="flex items-center justify-between"><span className="rounded-full bg-blue-400/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-blue-200">For companies</span><Icon name="arrow" className="h-5 w-5 text-blue-200 transition group-hover:translate-x-1" /></div>
              <h2 className="mt-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Hiring & career profile</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">Explore my professional experience, technical skills, education, recognition and selected projects relevant to engineering roles.</p>
              <div className="mt-7 flex flex-wrap gap-2">{["Experience", "Technical skills", "Projects", "Education"].map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300">{tag}</span>)}</div>
              <div className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-blue-200">View company portfolio <Icon name="arrow" /></div>
            </a>
            <a href={clientsHref} className="group rounded-[2rem] border border-cyan-200/20 bg-gradient-to-br from-blue-500/20 to-cyan-400/5 p-7 text-left shadow-2xl shadow-black/10 backdrop-blur-xl transition hover:-translate-y-1 hover:border-cyan-200/50 hover:bg-blue-400/15 sm:p-9">
              <div className="flex items-center justify-between"><span className="rounded-full bg-cyan-300/15 px-3 py-1.5 text-[10px] font-bold uppercase tracking-[.18em] text-cyan-100">For clients</span><Icon name="arrow" className="h-5 w-5 text-cyan-100 transition group-hover:translate-x-1" /></div>
              <h2 className="mt-8 text-2xl font-semibold tracking-tight text-white sm:text-3xl">Services & product work</h2>
              <p className="mt-4 text-sm leading-7 text-slate-300">See the mobile and fintech capabilities I bring to product teams, examples of relevant work and a clear process for discussing a project.</p>
              <div className="mt-7 flex flex-wrap gap-2">{["Mobile apps", "Fintech", "Android", "WebRTC & VoIP"].map(tag => <span key={tag} className="rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-[10px] font-semibold text-slate-300">{tag}</span>)}</div>
              <div className="mt-9 inline-flex items-center gap-2 text-sm font-bold text-cyan-100">Explore services <Icon name="arrow" /></div>
            </a>
          </div>
          <div className="mt-12 flex flex-wrap justify-center gap-x-8 gap-y-3 border-t border-white/10 pt-7 text-xs text-slate-400"><span>7+ years of experience</span><span>Android · iOS · Web</span><span>Fintech · Mobile · Communications</span><span>Open to remote collaboration</span></div>
        </div>
      </section>
      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-8 md:grid-cols-[.8fr_1.2fr] md:items-center lg:px-12">
          <div><div className="text-xs font-bold uppercase tracking-[.2em] text-blue-600">A little context</div><h2 className="mt-4 text-3xl font-semibold tracking-tight text-slate-950">Practical engineering, focused on useful products.</h2></div>
          <p className="text-sm leading-8 text-slate-500">My experience includes cross-platform and native mobile development, fintech-oriented product features, VoIP and real-time video, API integrations, testing and production delivery. The two portfolio views organize that experience for different conversations.</p>
        </div>
      </section>
    </main>
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12">
        <div><div className="text-sm font-bold tracking-tight text-slate-900">Prashant Padhariya<span className="text-blue-600">.</span></div><div className="mt-1 text-[10px] text-slate-400">Senior Software Engineer · Fintech · Mobile Engineering</div></div>
        <div className="flex items-center gap-5"><a href={gmailHref} target="_blank" rel="noreferrer" className="text-xs font-semibold text-slate-500 hover:text-blue-600">Email</a><a href={whatsappHref} target="_blank" rel="noreferrer" className="text-xs font-semibold text-slate-500 hover:text-emerald-600">WhatsApp · {whatsappNumber}</a><a href="https://linkedin.com/in/prashant-p-a84100106" target="_blank" rel="noreferrer" className="text-xs font-semibold text-slate-500 hover:text-blue-600">LinkedIn</a></div>
        <div className="text-[10px] text-slate-400">© {new Date().getFullYear()} Prashant Padhariya</div>
      </div>
    </footer>
  </div>;
}

const clientServices = [
  { number: "01", title: "Mobile app development", desc: "Cross-platform iOS and Android apps using React Native and TypeScript, from feature development to release." },
  { number: "02", title: "Native Android integrations", desc: "Kotlin and Java implementation for platform capabilities, SDK integrations and device-level workflows." },
  { number: "03", title: "Fintech product features", desc: "Wallets, payment flows, subscriptions, account experiences and API-connected product journeys." },
  { number: "04", title: "VoIP & real-time communication", desc: "SIP-based calling, audio/video communication, chat and WebRTC integrations." },
  { number: "05", title: "API & platform integration", desc: "REST API integration, authentication, notifications, Firebase and connected backend services." },
  { number: "06", title: "Testing & release support", desc: "Jest, Detox and Appium testing, debugging, performance improvements and CI/CD release workflows." }
];

const clientProjects = [
  { category: "FINTECH / SECURITY", title: "QVPN — VPN & Web Portal", desc: "Android VPN application built around WireGuard, supported by a React web portal and Spring Boot microservices." , stack: ["Kotlin", "WireGuard", "React.js", "Spring Boot"] },
  { category: "COMMUNICATIONS", title: "Fonimo UC", desc: "VoIP application experience covering calling, conferencing, call transfer, hold, mute, recording and push notifications.", stack: ["React Native", "TypeScript", "SIP.js"] },
  { category: "COLLABORATION", title: "Conexo WOP", desc: "Collaboration app with chat, group chat and audio/video calling capabilities.", stack: ["React Native", "Redux", "SIP.js"] },
  { category: "REAL-TIME VIDEO", title: "Video Conferencing", desc: "Multi-party real-time audio and video experience using WebRTC and Ant Media.", stack: ["React Native", "WebRTC", "Ant Media"] },
  { category: "BUSINESS APPLICATIONS", title: "Ankabut Customer & Agent", desc: "Connected customer and agent apps with calling, fingerprint authentication, digital signatures and API-backed workflows.", stack: ["React Native", "WebRTC", "REST APIs"] }
];

function ClientPortfolio() {
  return <div className="min-h-screen bg-[#f7f9fc] font-sans text-slate-900 selection:bg-blue-200 selection:text-blue-950">
    <PortfolioHeader audience="clients" />
    <main>
      <section className="relative isolate overflow-hidden bg-[#071a34] text-white">
        <div className="absolute inset-0 -z-10 opacity-30" style={{ backgroundImage: "linear-gradient(rgba(148,163,184,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,184,.10) 1px, transparent 1px)", backgroundSize: "54px 54px" }} />
        <div className="mx-auto grid max-w-7xl gap-10 px-5 pb-20 pt-20 sm:px-8 sm:pb-24 sm:pt-28 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:gap-16 lg:px-12">
          <div>
            <div className="mb-7 inline-flex items-center gap-3 rounded-full border border-blue-300/20 bg-blue-400/10 px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-blue-200"><span className="h-2 w-2 rounded-full bg-emerald-400" /> For clients & product teams</div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.03] tracking-[-.065em] sm:text-6xl lg:text-7xl">Let’s turn your product idea into a <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-cyan-300 bg-clip-text text-transparent">working experience.</span></h1>
            <p className="mt-7 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">I bring 7+ years of hands-on experience building mobile and connected products across fintech, Android, iOS, VoIP and real-time communication. I can work with your team on focused features or end-to-end mobile delivery.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400"><Icon name="whatsapp" /> Discuss a project <Icon name="arrow" /></a><a href={gmailHref} target="_blank" rel="noreferrer" className="inline-flex items-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:border-blue-300/60 hover:bg-white/5"><Icon name="mail" /> Email me</a></div>
            <div className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-t border-white/10 pt-6 text-xs text-slate-400"><span>Ahmedabad, India</span><span>Remote collaboration</span><span>Mobile · Fintech · Real-time</span></div>
          </div>
          <div className="rounded-[2rem] border border-white/15 bg-white/[.07] p-7 shadow-2xl shadow-black/20 backdrop-blur-xl sm:p-9">
            <div className="text-[10px] font-bold uppercase tracking-[.22em] text-blue-200">Capabilities at a glance</div>
            <div className="mt-7 space-y-5">{[["Mobile platforms", "React Native · Android · iOS"], ["Product domains", "Fintech · Commerce · Healthcare"], ["Communication", "VoIP · SIP · WebRTC · Ant Media"], ["Delivery", "Architecture · Integration · Testing · Release"]].map(([label,value]) => <div key={label} className="border-b border-white/10 pb-4 last:border-0 last:pb-0"><div className="text-xs text-slate-400">{label}</div><div className="mt-2 text-sm font-semibold text-white">{value}</div></div>)}</div>
            <div className="mt-7 rounded-2xl border border-blue-300/20 bg-blue-400/10 p-4"><p className="text-sm leading-6 text-slate-200">Clear communication, practical implementation and a focus on reliable product outcomes.</p></div>
          </div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading number="01" eyebrow="How I can help" title="Engineering support for the product lifecycle." description="Capabilities grounded in hands-on experience across mobile development, native integrations and connected product features." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{clientServices.map(item => <article key={item.number} className="rounded-3xl border border-slate-200 bg-white p-7 shadow-sm transition hover:-translate-y-1 hover:border-blue-200 hover:shadow-xl"><div className="mb-7 flex h-11 w-11 items-center justify-center rounded-2xl bg-blue-600 text-xs font-bold text-white shadow-lg shadow-blue-600/20">{item.number}</div><h3 className="text-lg font-semibold tracking-tight text-slate-950">{item.title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{item.desc}</p></article>)}</div>
        </div>
      </section>

      <section className="bg-[#eef4fc] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading number="02" eyebrow="Selected experience" title="Relevant work across different product domains." description="A sample of applications and platforms I have contributed to. Project details are summarized at a high level; proprietary code and client data are not shared." />
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{clientProjects.map((project,index) => <article key={project.title} className="rounded-3xl border border-blue-100 bg-white p-7 shadow-sm"><div className="mb-7 flex items-center justify-between"><span className="font-mono text-xs font-semibold tracking-widest text-blue-600">0{index+1}</span><span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1.5 text-[9px] font-bold tracking-[.14em] text-slate-500">{project.category}</span></div><h3 className="text-xl font-semibold tracking-tight text-slate-950">{project.title}</h3><p className="mt-3 min-h-[96px] text-sm leading-7 text-slate-500">{project.desc}</p><div className="mt-6 flex flex-wrap gap-2">{project.stack.map(tag => <span key={tag} className="rounded-full bg-slate-100 px-3 py-1.5 text-[10px] font-semibold text-slate-600">{tag}</span>)}</div></article>)}</div>
        </div>
      </section>

      <section className="py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <SectionHeading number="03" eyebrow="Working together" title="A straightforward path from scope to delivery." />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{[["01","Understand","Align on the product goal, scope, users, constraints and priorities."],["02","Plan","Break work into clear milestones, technical tasks and integration points."],["03","Build & test","Implement features, connect APIs and native capabilities, then test the experience."],["04","Release & support","Prepare builds, address issues and support a clear handover or next iteration."]].map(([number,title,desc]) => <article key={number} className="rounded-3xl border border-slate-200 bg-white p-6"><div className="font-mono text-xs font-bold text-blue-600">{number}</div><h3 className="mt-5 text-lg font-semibold text-slate-950">{title}</h3><p className="mt-3 text-sm leading-7 text-slate-500">{desc}</p></article>)}</div>
        </div>
      </section>

      <section className="px-5 pb-20 sm:px-8 sm:pb-28 lg:px-12">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-[#071a34] px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-20 -top-36 h-96 w-96 rounded-full border border-blue-300/15 shadow-[0_0_0_55px_rgba(59,130,246,.04),0_0_0_110px_rgba(59,130,246,.025)]" />
          <div className="relative grid gap-10 lg:grid-cols-[1fr_auto] lg:items-end">
            <div><div className="mb-4 text-xs font-bold uppercase tracking-[.22em] text-blue-300">04 / Start a conversation</div><h2 className="max-w-2xl text-3xl font-semibold leading-tight tracking-[-.045em] sm:text-5xl">Have a mobile or fintech product to build?</h2><p className="mt-5 max-w-xl text-sm leading-7 text-slate-300">Share a little about your product, current challenges and the kind of engineering support you need.</p><div className="mt-6 text-xs text-slate-400">{whatsappNumber} · Ahmedabad, India · Remote collaboration</div></div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col"><a href={whatsappHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-emerald-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-emerald-400"><Icon name="whatsapp" /> WhatsApp <Icon name="arrow" /></a><a href={gmailHref} target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full bg-blue-500 px-6 py-4 text-sm font-bold text-white transition hover:bg-blue-400"><Icon name="mail" /> Email me</a><a href="https://linkedin.com/in/prashant-p-a84100106" target="_blank" rel="noreferrer" className="inline-flex items-center justify-center gap-3 rounded-full border border-white/20 px-6 py-4 text-sm font-semibold text-white transition hover:bg-white/5"><Icon name="linkedin" /> LinkedIn</a></div>
          </div>
        </div>
      </section>
    </main>
    <footer className="border-t border-slate-200 bg-white"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 text-center sm:flex-row sm:px-8 sm:text-left lg:px-12"><div><div className="text-sm font-bold tracking-tight text-slate-900">Prashant Padhariya<span className="text-blue-600">.</span></div><div className="mt-1 text-[10px] text-slate-400">Client portfolio · Mobile & fintech engineering</div></div><div className="flex items-center gap-5"><a href={portfolioHomeHref} className="text-xs font-semibold text-slate-500 hover:text-blue-600">All portfolios</a><a href={hiringHref} className="text-xs font-semibold text-slate-500 hover:text-blue-600">For companies</a></div><div className="text-[10px] text-slate-400">© {new Date().getFullYear()} Prashant Padhariya</div></div></footer>
  </div>;
}

export const PortfolioWebsite = () => {
  const path = window.location.pathname.toLowerCase().replace(/\/+$/, "");
  if (path.endsWith("/clients")) return <ClientPortfolio />;
  if (path.endsWith("/hiring")) return <HiringPortfolio />;
  return <AudienceLanding />;
};
