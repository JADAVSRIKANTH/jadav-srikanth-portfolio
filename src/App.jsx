import React from "react";
import {
  ArrowUpRight, Mail, MapPin, Download, Code2, Braces, Database,
  BrainCircuit, Layers3, Menu, FileText, GraduationCap, Award, ExternalLink, 
} from "lucide-react";
import { Phone } from "lucide-react";
const profile = {
  name: "Jadav Srikanth",
  role: "Aspiring Software Engineer",
  tagline: "I build practical software solutions with a focus on software development, full-stack technologies and problem solving.",
  email: "jadavsrikanth573@gmail.com",
  github: "https://github.com/JADAVSRIKANTH",
  linkedin: "https://www.linkedin.com/in/jadav-srikanth-5318272a5/", // Add your LinkedIn profile URL when ready.
  location: "Hyderabad,Telangana, India",
  education: "B.Tech in Information Technology (Data Science)",
  college: "Vardhaman College of Engineering · JNTUH",
  cgpa: "8.3 / 10",
  resume: "/resume.pdf"
};

const skills = [
  { title: "Programming Languages", icon: Code2, items: ["C", "C++", "Java", "Python", "JavaScript"] },
  { title: "Frontend Development", icon: Braces, items: ["HTML", "CSS", "React.js"] },
  //{ title: "Backend & APIs", icon: Layers3, items: ["Node.js", "Express.js", "FastAPI", "REST APIs"] },
  { title: "Databases & Libraries", icon: Database, items: ["MongoDB", "MySQL", "C++ STL", "NumPy", "Pandas", "Matplotlib"] },
  { title: "Cloud & Developer Tools", icon: BrainCircuit, items: ["AWS", "Git", "GitHub", "Postman", "VS Code", "Vercel"] },
  { title: "Core Concepts", icon: Code2, items: ["DSA", "OOP", "DBMS", "Operating Systems", "Machine Learning", "Deep Learning"] }
];

const projects = [
  {
    number: "01",
    name: "TwinLoc",
    type: "Major Project · Digital Twin · Wireless Sensor Networks",
    description: "A Digital Twin-based WSN node localization platform that simulates sensor networks, estimates unknown node positions using hybrid metaheuristic optimization, and presents performance analytics such as RMSE, convergence and localization accuracy.",
    stack: ["React.js", "FastAPI", "Python", "MongoDB", "Hybrid MFO-GA"],
    link: "https://github.com/JADAVSRIKANTH/TwinLoc",
    linkLabel: "View repository"
  },
  {
    number: "02",
    name: "BookVerse",
    type: "Full Stack Web Application",
    description: "A web-based book recommendation platform with book discovery, search and filtering, personalized suggestions, and a space for readers to share reviews and ratings.",
    stack: ["React.js", "Node.js", "JavaScript"],
    link: "https://github.com/JADAVSRIKANTH/bookverse",
    linkLabel: "View repository"
  }
];

const education = [
  { degree: "B.Tech · Information Technology (Data Science)", institute: "Vardhaman College of Engineering, Shamshabad", board: "Jawaharlal Nehru Technological University Hyderabad", period: "2023 – 2027", score: "CGPA: 8.3 / 10" },
  { degree: "Intermediate · MPC", institute: "TSMS Junior College, Morgi", board: "Telangana State Board of Intermediate Education", period: "2021 – 2023", score: "90%" },
  { degree: "SSC · Class 10", institute: "TSMS School, Morgi", board: "Telangana Board of Secondary Education", period: "2021", score: "CGPA: 10.0 / 10" }
];

const certifications = [
  ["Microsoft Certified: SQL AI Developer Associate", "Microsoft · 2026", "Microsoft-SQL-AI.pdf"],
  ["Certified Smart Coder", "Smart Interviews · 2026", "Smart-Coder.pdf"],
  ["Artificial Intelligence Application Developer", "NIELIT · November 2025", "NIELIT-AI.pdf"],
  ["Certified Associate Professional AI ML Engineering (ZC-967) Q", "Zebrold · January 2026", "Zebrold-AI-ML.pdf"],
  ["Python Essentials 2", "Cisco · 2026", "Python-Essentials.pdf"],
  ["SQL Advanced", "HackerRank · 2025", "SQL-Advanced.pdf"],
  ["AWS Cloud Practitioner Essentials", "AWS · 2026", "AWS-Cloud.pdf"],
  ["Programming Using C++", "Infosys Springboard · 2025", "Programming-CPP.pdf"]
];

const achievements = [
  { value: "378+", label: "LeetCode problems solved" },
  { value: "800+", label: "Coding problems across platforms" },
  { value: "1447", label: "LeetCode contest rating" },
  { value: "Top 8%", label: "Smart Interviews global ranking" },
  { value: "1168", label: "Peak CodeChef rating" },
  { value: "100 Days", label: "LeetCode badge · 2025" }
];

function SectionTitle({ eyebrow, title, description }) {
  return <div className="section-title">
    <span className="eyebrow">{eyebrow}</span>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>;
}

function App() {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const nav = [["About", "#about"], ["Skills", "#skills"], ["Projects", "#projects"], ["Education", "#education"], ["Achievements", "#achievements"], ["Certifications", "#certifications"], ["Resume", "#resume"], ["Contact", "#contact"]];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="brand" href="#home"><span className="brand-mark">JS</span><span>Jadav Srikanth</span></a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation"><Menu size={21}/></button>
        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          {nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)}>{label}</a>)}
          <a className="nav-cta" href="#contact">Let's connect <ArrowUpRight size={15}/></a>
        </nav>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability"><span className="pulse"></span> OPEN TO INTERNSHIP & SOFTWARE ENGINEERING OPPORTUNITIES</div>
            <p className="hero-kicker">HELLO, I'M</p>
            <h1>Jadav <span>Srikanth.</span></h1>
            <h2>{profile.role}</h2>
            <p className="hero-text">{profile.tagline}</p>
            <div className="hero-actions">
              <a className="button primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a>
              <a className="button secondary" href={profile.resume} target="_blank" rel="noreferrer">View Resume <FileText size={16}/></a>
            </div>
            <div className="quick-meta">
              <span><MapPin size={15}/>{profile.location}</span>
              <span><Code2 size={15}/>B.Tech · Information Technology</span>
            </div>
          </div>
          <div className="hero-photo">
         <img src="/images/profile.jpeg" alt="Jadav Srikanth" />
          </div>
        </section>

        <section className="section-wrap about-section" id="about">
          <SectionTitle eyebrow="A LITTLE ABOUT ME" title="Turning ideas into working solutions." />
          <div className="about-grid">
            <div className="about-copy">
              <p>I'm a final-year Information Technology (Data Science) student at <strong>Vardhaman College of Engineering</strong>, affiliated with JNTUH. I enjoy solving problems, exploring new technologies and building applications that address practical needs.</p>
              <p>My interests include software engineering, full-stack development, artificial intelligence and machine learning, and data-focused systems. Through academic and personal projects, I've worked across frontend interfaces, backend APIs, databases and algorithmic problem solving.</p>
              <p>I'm a quick learner and self-motivated problem solver, eager to keep growing through meaningful engineering work.</p>
            </div>
            <div className="education-card">
              <span className="eyebrow">CURRENT EDUCATION</span>
              <h3>{profile.education}</h3>
              <p>{profile.college}</p>
              <div className="education-bottom"><span>Current CGPA</span><strong>{profile.cgpa}</strong></div>
              <div className="education-bottom"><span>Graduation</span><strong>2027</strong></div>
            </div>
          </div>
        </section>

        <section className="section-wrap" id="skills">
          <SectionTitle eyebrow="WHAT I WORK WITH" title="Technical skills" description="Technologies and areas I've studied or used in my projects." />
          <div className="skills-grid">
            {skills.map(({title, icon: Icon, items}) => <article className="skill-card" key={title}>
              <div className="skill-icon"><Icon size={20}/></div><h3>{title}</h3>
              <div className="tags">{items.map(item => <span className="tag" key={item}>{item}</span>)}</div>
            </article>)}
          </div>
        </section>

        <section className="section-wrap projects-section" id="projects">
          <SectionTitle eyebrow="SELECTED WORK" title="Featured projects" description="A selection of projects that demonstrate my interests and hands-on development experience." />
          <div className="projects-list">
            {projects.map(project => <article className="project-card" key={project.number}>
              <div className="project-number">{project.number}</div>
              <div className="project-main">
                <span className="eyebrow">{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.description}</p>
                <div className="tags">{project.stack.map(item => <span className="tag" key={item}>{item}</span>)}</div>
              </div>
              {project.link ? <a className="project-link" href={project.link} target="_blank" rel="noreferrer" aria-label={`Open ${project.name} repository`}><ArrowUpRight size={20}/></a> : <span className="project-pending">{project.linkLabel}</span>}
            </article>)}
          </div>
        </section>

        <section className="section-wrap education-section" id="education">
          <SectionTitle eyebrow="ACADEMIC BACKGROUND" title="Education" description="My academic journey and qualifications." />
          <div className="timeline-list">
            {education.map(item => <article className="timeline-card" key={item.degree}>
              <div className="timeline-icon"><GraduationCap size={20}/></div>
              <div className="timeline-content"><span className="eyebrow">{item.period}</span><h3>{item.degree}</h3><p>{item.institute}</p><span className="timeline-board">{item.board}</span></div>
              <strong className="timeline-score">{item.score}</strong>
            </article>)}
          </div>
        </section>

        <section className="section-wrap achievements-section" id="achievements">
          <SectionTitle eyebrow="PROBLEM SOLVING" title="Coding achievements" description="Selected coding milestones and learning achievements." />
          <div className="achievement-grid">
            {achievements.map(item => <div className="achievement-card" key={item.label}><strong>{item.value}</strong><span>{item.label}</span></div>)}
          </div>
          <p className="small-note">Coding statistics can change over time; update these figures as your profiles grow.</p>
        </section>

        <section className="section-wrap certifications-section" id="certifications">
              <SectionTitle
                eyebrow="CONTINUOUS LEARNING"
                title="Certifications"
                description="Courses and credentials listed in my resume."
              />

            <div className="certification-grid">
              {certifications.map(([name, issuer, file]) => (
              <a
                href={`/certificates/${file}`}
                target="_blank"
                rel="noopener noreferrer"
                className="certification-card"
                key={name}
              >
                <div className="cert-icon">
                  <Award size={19} />
                </div>

                <div>
                  <h3>{name}</h3>
                  <p>{issuer}</p>
                  <span>View Certificate ↗</span>
                </div>
              </a>
            ))}
            </div>
          </section>

        <section className="section-wrap resume-section" id="resume">
          <SectionTitle eyebrow="MY RESUME" title="A closer look at my experience." description="Select the resume preview to open the complete PDF in a new browser tab." />
          <a className="resume-preview-link" href={profile.resume} target="_blank" rel="noreferrer" aria-label="Open full resume PDF in a new tab">
            <div className="resume-preview-top"><span><FileText size={17}/> Jadav Srikanth · Resume.pdf</span><span className="preview-open"><ExternalLink size={15}/> Click to open full resume</span></div>
            <iframe className="resume-frame" src={`${profile.resume}#toolbar=0&navpanes=0&scrollbar=0`} title="Resume PDF preview" tabIndex={-1} aria-hidden="true" />
            <div className="resume-preview-overlay">Click anywhere on this preview to view the full resume <ArrowUpRight size={18}/></div>
          </a>
          <div className="resume-actions">
            <a className="button primary" href={profile.resume} target="_blank" rel="noreferrer">View Full Resume <ArrowUpRight size={17}/></a>
            <a className="button secondary" href={profile.resume} download="Jadav-Srikanth-Resume.pdf">Download Resume <Download size={16}/></a>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner">
            <span className="eyebrow">HAVE AN OPPORTUNITY?</span>
            <h2>Let's build something<br/><span>meaningful.</span></h2>
            <p>I'm interested in internship and entry-level opportunities where I can learn, contribute and grow as a software engineer.</p>
            <a className="button primary" href={`mailto:${profile.email}`}>Email me <ArrowUpRight size={17}/></a>
            <div className="social-links">
              <a href={profile.github} target="_blank" rel="noreferrer"><span className="social-symbol">GH</span> GitHub</a>
              {profile.linkedin ? <a href={profile.linkedin} target="_blank" rel="noreferrer"><span className="social-symbol">in</span> LinkedIn</a> : null}
              <a href={`mailto:${profile.email}`}><Mail size={18}/> {profile.email}</a>
              <a href="tel:+916304903874" className="contact-link">
                <Phone size={18} />
                <span>
                  <strong>Phone:</strong> +91 6304903874
                </span>
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer"><span>© {new Date().getFullYear()} Jadav Srikanth</span><a href="#home">Back to top ↑</a><span>Designed & built with React</span></footer>
    </div>
  );
}

export default App;
