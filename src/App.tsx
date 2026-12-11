import {useEffect, useState} from "react";
import {
    FaArrowDown,
    FaArrowRight,
    FaArrowUpRightFromSquare,
    FaBars,
    FaBriefcase,
    FaCheck,
    FaCode,
    FaDownload,
    FaEnvelope,
    FaGithub,
    FaLinkedin,
    FaLocationDot,
    FaMoon,
    FaSun,
    FaUserGroup,
    FaXmark,
} from "react-icons/fa6";
import {certifications} from "./data";
import {certificate} from "./types";
import "./App.css";

type Theme = "dark" | "light";

const links = [
    ["About", "#about"],
    ["Experience", "#experience"],
    ["Work", "#work"],
    ["Skills", "#skills"],
    ["Certifications", "#certifications"],
    ["Contact", "#contact"],
];

const skills = [
    {
        title: "Automation Engineering",
        items: ["Playwright", "Selenium WebDriver", "TestNG", "JUnit", "Page Object Model", "BDD-style journeys"]
    },
    {
        title: "API & Backend Testing",
        items: ["Rest Assured", "Postman", "Newman", "REST APIs", "Cross-service testing", "SQL"]
    },
    {title: "Languages & Frameworks", items: ["Java", "TypeScript", "JavaScript", "Spring Boot", "React", "Node.js"]},
    {
        title: "CI/CD & Infrastructure",
        items: ["GitHub Actions", "Docker", "Selenium Grid", "AWS", "Linux", "OpenTelemetry"]
    },
];

const projects = [
    {
        number: "01",
        category: "Backend E2E · CI/CD · Quality Engineering",
        title: "Centralized QA pipeline & backend E2E automation",
        description: "Architected a centralized QA pipeline and backend end-to-end automation framework from scratch, establishing release validation across 4–5 connected services and components.",
        details: ["Cross-service subscription and license workflows", "Synthetic OTel/Langfuse trace and billing validation", "Billing report and CSV data assertions", "CI/CD quality gates and execution artifacts"],
        stack: ["Playwright", "TypeScript", "OpenTelemetry", "Langfuse", "GitHub Actions"],
    },
    {
        number: "02",
        category: "UI Automation · Automation Debt",
        title: "International client UI automation initiatives",
        description: "Contributed to multiple international client engagements, including a central QA initiative to reduce automation debt and establishing frontend automation coverage for a separate team.",
        details: ["Automated approximately 120 existing test cases", "Established an initial suite of approximately 30 test cases for a new team", "Applied Page Object Model and reusable components"],
        stack: ["Playwright", "TypeScript", "Page Object Model"],
    },
    {
        number: "03",
        category: "FinTech · Workflow Automation · SFTP",
        title: "Invoice lifecycle & limit-processing automation",
        description: "Developed a Java-based automation framework for connected invoice-processing and limit-node workflows involving SFTP, asynchronous processing, and acknowledgement validation.",
        details: ["Dynamic test-data and structured file generation", "Automated SFTP uploads and file transfers", "Asynchronous processing waits and ACK validation", "Recognized by the VP of Engineering"],
        stack: ["Java", "TestNG", "JSch", "Apache POI", "SQL"],
    },
    {
        number: "04",
        category: "Framework Refactoring · Execution Optimization",
        title: "Selenium framework refactoring",
        description: "Refactored a legacy Java-Selenium suite into a maintainable Page Object Model, removing duplicated workflow logic and replacing static waits with dynamic synchronization.",
        details: ["Introduced reusable page and workflow methods", "Removed extensive Thread.sleep() usage", "Reduced comparable execution time from ~10 minutes to 1–2 minutes without parallel execution"],
        stack: ["Java", "Selenium", "TestNG", "Maven"],
    },
];

const experience = [
    {
        role: "Senior Automation Engineer",
        company: "Qualimatrix Technologies Pvt. Ltd.",
        period: "Apr 2024 — Present",
        summary: "Working across client engagements in automation engineering and quality assurance.",
        points: [
            "Architected a centralized QA pipeline and backend E2E automation framework for multiple connected services.",
            "Built cross-service user journeys covering subscriptions, user-license allocation, billing usage, and report validation.",
            "Contributed to automation debt reduction, API integration suites, and CI/CD release quality gates.",
            "Mentored junior automation engineers and conducted approximately 30+ technical interviews for both in-house and vendor engagements.",
        ],
    },
    {
        role: "Senior Quality Engineer",
        company: "Recro · Kotak Banking-as-a-Service implementation",
        period: "Mar 2023 — Oct 2023",
        summary: "Started with the DFX team on the core product and later became the primary point of contact for a major implementation.",
        points: [
            "Developed a Java-based framework for SFTP-driven invoice and limit-node processing workflows.",
            "Automated test-data generation, SFTP operations, asynchronous file processing, and ACK validation.",
            "Provided UAT and production support, investigating issues with AWS-hosted SFTP resources and SQL.",
            "Received special recognition from the VP of Engineering.",
        ],
    },
    {
        role: "Lead QA Engineer",
        company: "eShishyamaam Guru Pvt. Ltd.",
        period: "Jul 2018 — Mar 2023",
        summary: "Supported an EdTech ERP platform across web and mobile applications while leading day-to-day QA activities.",
        points: [
            "Handled an average team of three resources and created and maintained frontend and backend automation suites.",
            "Worked with teachers and end clients to understand requirements and resolve application issues.",
            "Delivered technical training to non-technical resources and contributed minor changes to Java Spring Boot, Angular, and Ionic applications.",
        ],
    },
];

const SectionHeading = ({eyebrow, title, description}: { eyebrow: string; title: string; description?: string }) => (
    <div className="section-heading reveal">
        <span className="eyebrow">{eyebrow}</span>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
    </div>
);

const CertificateCard = ({item}: { item: certificate }) => (
    <article className="certificate-card reveal">
        <a className="certificate-image" href={item.url} target="_blank" rel="noreferrer"
           aria-label={`View ${item.name} certificate`}>
            {item.imgSrc && <img src={item.imgSrc} alt={item.alt || item.name} loading="lazy"/>}
            <span className="image-open"><FaArrowUpRightFromSquare/></span>
        </a>
        <div className="certificate-copy">
            <span className="certificate-publisher">{item.publisher}</span>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <a className="text-link" href={item.url} target="_blank" rel="noreferrer">View
                credential <FaArrowUpRightFromSquare/></a>
        </div>
    </article>
);

function App() {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = window.localStorage.getItem("portfolio-theme");
        return saved === "light" ? "light" : "dark";
    });
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        window.localStorage.setItem("portfolio-theme", theme);
        document.documentElement.style.colorScheme = theme;
    }, [theme]);

    useEffect(() => {
        const revealElements = document.querySelectorAll<HTMLElement>(".reveal");

        // Keep content visible when motion is disabled or IntersectionObserver is unavailable.
        if (
            window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
            !("IntersectionObserver" in window)
        ) {
            revealElements.forEach((element) => element.classList.add("is-visible"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries, currentObserver) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        currentObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.08,
                rootMargin: "0px 0px -24px 0px",
            }
        );

        revealElements.forEach((element) => observer.observe(element));

        return () => observer.disconnect();
    }, []);

    const closeMenu = () => setMenuOpen(false);

    return (
        <div className="portfolio" data-theme={theme}>
            <header className="site-header">
                <nav className="nav-shell" aria-label="Main navigation">
                    <a href="#home" className="brand" onClick={closeMenu}>
                        <span className="brand-mark">HB</span>
                        <span>Harshit Bhardwaj</span>
                    </a>
                    <div className={`nav-links ${menuOpen ? "is-open" : ""}`}>
                        {links.map(([label, href]) => <a key={href} href={href} onClick={closeMenu}>{label}</a>)}
                    </div>
                    <div className="nav-actions">
                        <button className="theme-toggle" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                                aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
                                title="Toggle theme">
                            {theme === "dark" ? <FaSun/> : <FaMoon/>}
                        </button>
                        <a className="nav-resume" href="/Resume.pdf" target="_blank" rel="noreferrer"><FaDownload/>
                            <span>Resume</span></a>
                        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}
                                aria-label={menuOpen ? "Close menu" : "Open menu"}>
                            {menuOpen ? <FaXmark/> : <FaBars/>}
                        </button>
                    </div>
                </nav>
            </header>

            <main>
                <section className="hero section-wrap" id="home">
                    <div className="hero-grid">
                        <div className="hero-copy">
                            <div className="availability"><span className="availability-dot"/> Open to permanent remote
                                opportunities
                            </div>
                            <p className="hero-kicker">Hello, I'm</p>
                            <h1>Harshit <span>Bhardwaj.</span></h1>
                            <h2>Senior Automation Engineer <span>/ SDET</span></h2>
                            <p className="hero-intro">I build reliable automation solutions across UI, APIs, and backend
                                systems — from designing frameworks to validating complex, cross-service business
                                workflows.</p>
                            <div className="hero-actions">
                                <a className="button button-primary" href="#work">Explore my work <FaArrowRight/></a>
                                <a className="button button-secondary" href="/Resume.pdf" target="_blank"
                                   rel="noreferrer">View resume <FaDownload/></a>
                            </div>
                            <div className="hero-socials">
                                <a href="https://www.linkedin.com/in/harshit-bhardwaj-9920bb26a/" target="_blank"
                                   rel="noreferrer"><FaLinkedin/> LinkedIn</a>
                                <a href="https://github.com/harshitBhardwaj97" target="_blank"
                                   rel="noreferrer"><FaGithub/> GitHub</a>
                                <a href="mailto:harshitbhardwaj97@gmail.com"><FaEnvelope/> Email</a>
                            </div>
                        </div>
                        <div className="hero-aside" aria-label="Professional summary">
                            <div className="code-window">
                                <div className="window-top"><span/><span/><span/><small>quality-engineering.ts</small>
                                </div>
                                <div className="code-content">
                                    <p><span className="code-muted">01</span> <span
                                        className="code-purple">const</span> engineer = {'{'}</p>
                                    <p><span className="code-muted">02</span> &nbsp; experience: <span
                                        className="code-green">"8+ years"</span>,</p>
                                    <p><span className="code-muted">03</span> &nbsp; focus: [</p>
                                    <p><span className="code-muted">04</span> &nbsp;&nbsp; <span
                                        className="code-green">"Automation"</span>,</p>
                                    <p><span className="code-muted">05</span> &nbsp;&nbsp; <span className="code-green">"API & Backend"</span>,
                                    </p>
                                    <p><span className="code-muted">06</span> &nbsp;&nbsp; <span className="code-green">"CI/CD Quality Gates"</span>
                                    </p>
                                    <p><span className="code-muted">07</span> &nbsp; ],</p>
                                    <p><span className="code-muted">08</span> &nbsp; mindset: <span
                                        className="code-green">"Quality by design"</span></p>
                                    <p><span className="code-muted">09</span> {'}'};</p>
                                </div>
                                <div className="code-status"><span><span className="availability-dot"/> Building dependable software</span><span>● TypeScript</span>
                                </div>
                            </div>
                            <div className="hero-note"><span className="note-icon"><FaCode/></span>
                                <div><strong>Engineering beyond test cases</strong><p>Understanding systems, workflows,
                                    and the quality behind them.</p></div>
                            </div>
                        </div>
                    </div>
                    <a className="scroll-cue" href="#about"><FaArrowDown/> Scroll to explore</a>
                </section>


                <section className="stats-strip" aria-label="Career highlights">
                    <div className="stats-inner">
                        <div><strong>8+</strong><span>Years in Quality Engineering</span></div>
                        <div><strong>Multiple</strong><span>International Client Engagements</span></div>
                        <div><strong>Multiple</strong><span>Automation Frameworks architected from scratch</span></div>
                        <div><strong>30+</strong><span>Technical interviews conducted</span></div>
                    </div>
                </section>


                <section className="section-wrap section-block" id="about">
                    <SectionHeading eyebrow="A little about me" title="Quality is more than finding bugs."
                                    description="I enjoy understanding the system behind the feature — and building the confidence to ship it."/>
                    <div className="about-layout reveal">
                        <div className="about-main">
                            <p>I'm a Senior Automation Engineer / SDET with <strong>8+ years of experience</strong> in
                                Quality Engineering, specializing in test automation, framework development, and
                                end-to-end testing across UI, API, and backend systems.</p>
                            <p>I've worked across <strong>EdTech and FinTech</strong>, as well as enterprise systems
                                involving multiple services, integrations, and business workflows. My work has included
                                building automation frameworks from scratch, modernizing existing suites, and
                                integrating automated checks into CI/CD pipelines.</p>
                            <p>Beyond automation, I'm interested in how services communicate, how data moves through
                                systems, and how maintainable software is designed. That curiosity continues to drive my
                                learning in <strong>backend development, Java, and Spring Boot</strong>.</p>
                        </div>
                        <aside className="about-aside">
                            <div className="aside-icon"><FaLocationDot/></div>
                            <span className="aside-label">Based in</span><strong>India</strong>
                            <div className="aside-divider"/>
                            <div className="aside-icon"><FaBriefcase/></div>
                            <span className="aside-label">Currently exploring</span><strong>Permanent remote
                            roles</strong>
                            <div className="aside-divider"/>
                            <div className="aside-icon"><FaUserGroup/></div>
                            <span className="aside-label">Also enjoy</span><strong>Mentoring & knowledge
                            sharing</strong>
                        </aside>
                    </div>
                </section>

                <section className="section-wrap section-block" id="experience">
                    <SectionHeading eyebrow="Career journey" title="Experience & ownership"
                                    description="A snapshot of the teams, products, and engineering challenges I've contributed to."/>
                    <div className="timeline">
                        {experience.map((job, index) => (
                            <article className="timeline-item reveal" key={job.company}>
                                <div className="timeline-marker"><span>{String(index + 1).padStart(2, "0")}</span></div>
                                <div className="timeline-card">
                                    <div className="timeline-top">
                                        <div><h3>{job.role}</h3><h4>{job.company}</h4></div>
                                        <span className="timeline-period">{job.period}</span></div>
                                    <p className="timeline-summary">{job.summary}</p>
                                    <ul>{job.points.map((point) => <li key={point}><FaCheck/> <span>{point}</span>
                                    </li>)}</ul>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="section-wrap section-block" id="work">
                    <SectionHeading eyebrow="Selected contributions" title="Work that made a difference."
                                    description="A few examples of the automation systems, workflows, and improvements I've worked on."/>
                    <div className="project-grid">
                        {projects.map((project) => (
                            <article className="project-card reveal" key={project.number}>
                                <div className="project-topline">
                                    <span>{project.number} / 04</span><span>{project.category}</span></div>
                                <h3>{project.title}</h3>
                                <p className="project-description">{project.description}</p>
                                <ul className="project-details">{project.details.map((detail) => <li key={detail}>
                                    <FaCheck/>{detail}</li>)}</ul>
                                <div className="tag-list">{project.stack.map((tag) => <span
                                    key={tag}>{tag}</span>)}</div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="section-wrap section-block" id="skills">
                    <SectionHeading eyebrow="Technical toolkit" title="Tools I work with"
                                    description="A practical mix of automation, programming, API testing, and delivery tooling."/>
                    <div className="skills-grid">
                        {skills.map((group, index) => (
                            <article className="skill-card reveal" key={group.title}>
                                <span className="skill-index">0{index + 1}</span><h3>{group.title}</h3>
                                <div className="tag-list">{group.items.map((item) => <span
                                    key={item}>{item}</span>)}</div>
                            </article>
                        ))}
                    </div>
                </section>

                <section className="section-wrap section-block" id="certifications">
                    <SectionHeading eyebrow="Continuous learning" title="Certifications & learning"
                                    description="A selection of courses and credentials reflecting my continued investment in engineering skills."/>
                    <div className="certification-grid">
                        {certifications.map((item) => <CertificateCard item={item} key={item.url}/>)}
                    </div>
                </section>

                <section className="section-wrap contact-section" id="contact">
                    <div className="contact-panel reveal">
                        <div className="contact-copy">
                            <span className="eyebrow">Have an opportunity in mind?</span>
                            <h2>Let's build something <span>reliable.</span></h2>
                            <p>I'm currently exploring permanent remote opportunities across SDET, Senior Automation
                                Engineer, and suitable Software Engineering roles. If you think there could be a fit,
                                I'd be glad to connect.</p>
                            <a className="button button-primary" href="mailto:harshitbhardwaj97@gmail.com">Get in
                                touch <FaArrowRight/></a>
                        </div>
                        <div className="contact-links">
                            <a href="mailto:harshitbhardwaj97@gmail.com"><span><FaEnvelope/></span>
                                <div><small>Email</small><strong>harshitbhardwaj97@gmail.com</strong></div>
                                <FaArrowUpRightFromSquare/></a>
                            <a href="https://www.linkedin.com/in/harshit-bhardwaj-9920bb26a/" target="_blank"
                               rel="noreferrer"><span><FaLinkedin/></span>
                                <div><small>LinkedIn</small><strong>Connect professionally</strong></div>
                                <FaArrowUpRightFromSquare/></a>
                            <a href="https://github.com/harshitBhardwaj97" target="_blank"
                               rel="noreferrer"><span><FaGithub/></span>
                                <div><small>GitHub</small><strong>Explore my code</strong></div>
                                <FaArrowUpRightFromSquare/></a>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="site-footer">
                <div><a href="#home" className="brand"><span
                    className="brand-mark">HB</span><span>Harshit Bhardwaj</span></a><p>Built with care, curiosity, and
                    a quality-first mindset.</p></div>
                <span>© {new Date().getFullYear()} Harshit Bhardwaj</span></footer>
        </div>
    );
}

export default App;