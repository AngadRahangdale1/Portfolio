import React, { useState, useRef } from 'react'
import './App.css'
import ProjectsNavItem from './components/ProjectsNavItem'
import SkillsNavItem from './components/SkillsNavItem'
import CertificatesNavItem from './components/CertificatesNavItem'
import JourneyNavItem from './components/JourneyNavItem'
import HomeNavItem from './components/HomeNavItem'
import AboutNavItem from './components/AboutNavItem'
import ContactNavItem from './components/ContactNavItem'
import Form from './Form'
import HeroArt from './assets/hero.png'
import AngadImg from './assets/AngadImg.png'
import ReactLogo from './assets/react.svg'
import ViteLogo from './assets/vite.svg'
import CertImg1 from './assets/Screenshot 2025-08-30 225519 (1).png'
import CertImg2 from './assets/Screenshot 2026-03-23 005912.png'
import CertImg3 from './assets/Screenshot 2026-03-23 010023.png'
import CertImg4 from './assets/Screenshot 2026-03-23 010116.png'
import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'
import {
  SiHtml5,
  SiJavascript,
  SiReact,
  SiNodedotjs,
  SiMongodb,
  SiTailwindcss,
  SiGit,
  SiC,
  SiCplusplus,
  SiPython,
  SiPhp,
} from 'react-icons/si'

const projects = [
  {
    id: 'e-learning',
    title: 'E-Learning Website',
    description:
      'An interactive e-learning platform designed to connect students and teachers in a digital learning environment. Students can explore available courses, enroll, and access learning content, while teachers can create, manage, and publish courses easily. The platform focuses on simplicity, accessibility, and effective knowledge sharing.',
    image: HeroArt,
    githubUrl: 'https://github.com/AngadRahangdale1/E-Learning-Website',
  },
  {
    id: 'bookify',
    title: 'BOOKIFY',
    description:
      'BOOKIFY is a modern book discovery web app where readers can explore titles, track what they are reading, and save favourites. It focuses on a clean, distraction-free layout so users can quickly scan book details and reviews. Responsive design ensures it works smoothly on desktop and mobile, and the structure makes it easy to add features like recommendations and filters.',
    image: ReactLogo,
    githubUrl: 'https://github.com/AngadRahangdale1/BOOKIFY',
  },
  {
    id: 'stocify',
    title: 'Stocify',
    description:
      'A full-stack stock trading dashboard built with the MERN stack. It provides stock search, live India market data, portfolio tracking, and transaction history so users can follow their investments in one place. Stocify also includes profile settings and contact/query management to support a complete user workflow.',
    image: ViteLogo,
    githubUrl: 'https://github.com/AngadRahangdale1/Stocify',
  },
  {
    id: 'internship-tracker',
    title: 'Internship Tracker',
    description:
      'A single-page web application that helps students track and manage their job and internship applications efficiently. Built with pure HTML, CSS, and JavaScript, it stays lightweight, fast, and requires no backend server. Students can log applications, monitor status, and keep all opportunities organised in one place.',
    image: HeroArt,
    githubUrl: 'https://github.com/AngadRahangdale1/Internship-Tracker',
  },
  {
    id: 'dashboard',
    title: 'Dashboard Concept',
    description: 'Responsive analytics dashboard with charts and dark theme.',
    image: ReactLogo,
    githubUrl: 'https://github.com/your-username/dashboard-concept',
  },
]

const skills = [
  { id: 'html', label: 'HTML', Icon: SiHtml5 },
  { id: 'js', label: 'JavaScript', Icon: SiJavascript },
  { id: 'react', label: 'React', Icon: SiReact },
  { id: 'node', label: 'Node.js', Icon: SiNodedotjs },
  { id: 'mongo', label: 'MongoDB', Icon: SiMongodb },
  { id: 'tailwind', label: 'Tailwind CSS', Icon: SiTailwindcss },
  { id: 'git', label: 'Git & GitHub', Icon: SiGit },
  { id: 'c', label: 'C', Icon: SiC },
  { id: 'cpp', label: 'C++', Icon: SiCplusplus },
  { id: 'python', label: 'Python', Icon: SiPython },
  { id: 'php', label: 'PHP', Icon: SiPhp },
]

const certificates = [
  {
    id: 'web-dev',
    title: 'Web Development Fundamentals',
    description: 'Comprehensive course covering HTML5, CSS3, and responsive design. Mastered layout techniques, flexbox, grid, and mobile-first approaches to build pixel-perfect web interfaces.',
    image: CertImg1,
  },
  {
    id: 'javascript',
    title: 'JavaScript Advanced Concepts',
    description: 'Deep dive into ES6+, async programming, closures, prototypes, and functional programming. Built strong foundations for modern web development with practical projects.',
    image: CertImg2,
  },
  {
    id: 'react-dev',
    title: 'React & Full Stack Development',
    description: 'Mastered React hooks, state management, component architecture, and integration with backend APIs. Built dynamic applications with performance optimization and best practices.',
    image: CertImg3,
  },
  {
    id: 'mern-stack',
    title: 'MERN Stack Specialization',
    description: 'Complete full-stack development using MongoDB, Express, React, and Node.js. Deployed production-ready applications with authentication, databases, and scalable architecture.',
    image: CertImg4,
  },
]

const journeyTimeline = [
  {
    id: 1,
    phase: 'Education Foundation',
    period: 'Apr 2018 - Mar 2020',
    title: 'Matriculation',
    school: 'Progressive English School, Gondia',
    description: 'Started my academic journey with strong foundational learning. Achieved 90% marks in matriculation, building a solid base in science and mathematics. Developed problem-solving skills and curiosity for technology.',
    highlights: ['90% Aggregate', 'Science & Tech Focus', 'Foundation Building'],
    icon: '🎓',
    color: 'from-blue-500 to-cyan-500',
    type: 'education'
  },
  {
    id: 2,
    phase: 'Advanced Learning',
    period: 'Mar 2022 - Mar 2023',
    title: 'Intermediate (12th)',
    school: 'Progressive Science Junior College, Gondia',
    description: 'Continued advanced studies with focus on science. Scored 75% in intermediate, strengthening technical concepts. Started exploring programming languages and web development fundamentals.',
    highlights: ['75% Aggregate', 'Science Stream', 'Tech Exploration'],
    icon: '📚',
    color: 'from-purple-500 to-pink-500',
    type: 'education'
  },
  {
    id: 3,
    phase: 'University Journey',
    period: 'Aug 2023 - Present',
    title: 'Bachelor of Technology - CSE',
    school: 'Lovely Professional University, Phagwara',
    description: 'Currently pursuing BTech in Computer Science & Engineering at one of India\'s leading universities. CGPA: 6.5. Gained hands-on experience in full-stack development, database design, and software architecture.',
    highlights: ['Full-Stack Development', 'Database Design', 'Software Architecture', 'Competitive Programming'],
    icon: '🏫',
    color: 'from-indigo-500 to-blue-500',
    type: 'education'
  },
  {
    id: 4,
    phase: 'Skill Building',
    period: 'Mar 2025',
    title: '72-Hour Java Programming Challenge',
    school: 'Iamneo Platform',
    description: 'Completed intensive 72-hour Java programming bootcamp. Mastered object-oriented programming, data structures, and algorithm design. Built strong foundation in core programming concepts.',
    highlights: ['OOP Concepts', 'Data Structures', 'Algorithm Design'],
    icon: '⚙️',
    color: 'from-orange-500 to-red-500',
    type: 'certification'
  },
  {
    id: 5,
    phase: 'Competition & Leadership',
    period: 'May 2025',
    title: 'Top 20 University Coding Contest',
    school: 'iamneo Competitive Programming Challenge',
    description: 'Secured a top 20 rank in a competitive university coding contest among hundreds of participants. Demonstrated strong problem-solving abilities and algorithmic thinking under pressure.',
    highlights: ['rank 20', 'Competitive Programming', 'Problem Solving Excellence'],
    icon: '🏆',
    color: 'from-yellow-500 to-amber-500',
    type: 'achievement'
  },
  {
    id: 6,
    phase: 'Leadership Role',
    period: 'Feb 2025',
    title: 'Head of Operations - International MUN',
    school: 'Global Conference Management',
    description: 'Served as Head of Operations at an International Global Conference Model UN (MUN), managing large-scale events across 3+ states in India. Developed leadership, organizational, and project management skills.',
    highlights: ['Event Management', '3+ States Leadership', 'Team Coordination'],
    icon: '👥',
    color: 'from-green-500 to-emerald-500',
    type: 'achievement'
  },
  {
    id: 7,
    phase: 'Cloud & Cloud Tech',
    period: 'Dec 2025',
    title: 'Cloud Computing Certification',
    school: 'NPTEL (National Programme on Technology Enhanced Learning)',
    description: 'Completed cloud computing certification. Learned cloud architecture, deployment models, and cloud-native application design. Gained expertise in scalable system design.',
    highlights: ['Cloud Architecture', 'Deployment Models', 'Scalable Systems'],
    icon: '☁️',
    color: 'from-cyan-500 to-blue-500',
    type: 'certification'
  },
  {
    id: 8,
    phase: 'Technology Event',
    period: 'July 2025',
    title: 'React.js Unfiltered - AI Alchemist',
    school: 'Gyan Ganga Institute of Technology & Science',
    description: 'Participated in advanced React.js workshop focused on AI integration. Explored cutting-edge React patterns, performance optimization, and AI-powered features in web applications.',
    highlights: ['React.js Advanced', 'AI Integration', 'Modern Patterns'],
    icon: '⚛️',
    color: 'from-blue-400 to-cyan-400',
    type: 'event'
  },
  {
    id: 9,
    phase: 'Full-Stack Projects',
    period: 'Apr 2025',
    title: 'E-Learning Platform - AI Powered',
    school: 'Personal Project | GitHub',
    description: 'Built a full-stack e-learning platform using React, Node.js, Express, MongoDB, and Google Gemini API. Implemented dual-role access control, course management, and AI-powered recommendations. Increased user engagement by 25%.',
    highlights: ['React + Node.js', 'MongoDB', 'Google Gemini AI', '25% Engagement Boost', '100+ Courses Support'],
    icon: '🎯',
    color: 'from-violet-500 to-purple-500',
    type: 'project'
  },
  {
    id: 10,
    phase: 'Modern Web Development',
    period: 'Feb 2026',
    title: 'BOOKIFY - Online Reading Platform',
    school: 'Personal Project | GitHub',
    description: 'Developed a full-stack book discovery platform using React 19, Vite, Firebase, and Firestore. Implemented automated book-ingestion workflow, reducing manual effort by 60%. Created responsive dashboard with personalized recommendations.',
    highlights: ['React 19 + Vite', 'Firebase', 'Firestore', '60% Effort Reduction', 'Real-time Features'],
    icon: '📖',
    color: 'from-rose-500 to-pink-500',
    type: 'project'
  },
  {
    id: 11,
    phase: 'Frontend Excellence',
    period: 'Feb 2026',
    title: 'FrontEnd Developer React Certification',
    school: 'HackerRank',
    description: 'Earned FrontEnd Developer React certification from HackerRank, validating expertise in React.js, component design, state management, and modern frontend development practices.',
    highlights: ['React Mastery', 'Component Design', 'State Management', 'Frontend Best Practices'],
    icon: '✅',
    color: 'from-lime-500 to-green-500',
    type: 'certification'
  },
  {
    id: 12,
    phase: 'Professional Experience',
    period: 'Jan 2026 - Feb 2026',
    title: 'IT Intern at Unigreen Pvt Ltd',
    school: 'Unigreen Pvt Ltd',
    description: 'Worked as IT Intern managing website maintenance and optimization. Achieved 99.9% website uptime, identified and resolved 40+ front-end bugs, implemented Firebase authentication and database management. Enhanced user engagement through responsive UI development.',
    highlights: ['99.9% Uptime', '40+ Bugs Fixed', 'Firebase Integration', 'UI/UX Enhancement'],
    icon: '💼',
    color: 'from-teal-500 to-cyan-500',
    type: 'internship'
  },
]

const aboutWheelSections = [
  {
    id: 'profile',
    title: 'Who I Am',
    detail:
      'I am Angad Rahangdale, a full-stack focused developer who enjoys building clean, scalable, and engaging web products with strong user experience.',
    icon: '🧠',
  },
  {
    id: 'education',
    title: 'Education',
    detail:
      'Pursuing B.Tech in Computer Science and Engineering at Lovely Professional University, with a practical learning approach through projects and coding.',
    icon: '🎓',
  },
  {
    id: 'internship',
    title: 'Internship Impact',
    detail:
      'At Unigreen Pvt Ltd, I maintained and optimized web platforms, achieved 99.9% uptime, and resolved 40+ front-end issues with production reliability.',
    icon: '💼',
  },
  {
    id: 'projects',
    title: 'Project Builder',
    detail:
      'Built BOOKIFY and an AI-powered E-Learning platform using React, Node.js, MongoDB, Firebase, and modern architecture for real user value.',
    icon: '🚀',
  },
  {
    id: 'stack',
    title: 'Tech Stack',
    detail:
      'Skilled in JavaScript, TypeScript, React, Tailwind, Express, MongoDB, Firebase, Socket.io, and Git-based collaborative development workflows.',
    icon: '⚙️',
  },
  {
    id: 'certifications',
    title: 'Certifications',
    detail:
      'Earned key certifications in Frontend React (HackerRank), Cloud Computing (NPTEL), and Java programming to validate hands-on technical depth.',
    icon: '📜',
  },
  {
    id: 'achievements',
    title: 'Achievements',
    detail:
      'Secured Top 20 in a university coding contest and actively participated in React + AI events to sharpen competitive and practical development skills.',
    icon: '🏆',
  },
  {
    id: 'leadership',
    title: 'Leadership',
    detail:
      'Led operations for an International MUN conference across 3+ states, strengthening event planning, team coordination, and execution under pressure.',
    icon: '🌍',
  },
]

// UPDATED HERO SECTION
function HeroSection({ sectionRef }) {
  const resumeFilePath = `${import.meta.env.BASE_URL}resume.pdf`

  return (
    <section ref={sectionRef} className="hero-shell">
      <div className="hero-panel flex w-full max-w-5xl flex-col items-center gap-10 py-4 md:flex-row md:items-stretch">
        <div className="flex-1 space-y-4 text-left mt-8 md:mt-0">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-300/80">Angad · Portfolio</p>
          <h1 className="text-4xl font-semibold text-white md:text-6xl">
            Angad
            <span className="mt-2 block text-xl font-medium text-slate-100 md:text-3xl">
              Software Engineer
            </span>
            <span className="mt-4 block text-base font-normal text-slate-300/90 md:text-xl">
              "Crafting clean, interactive experiences in a galaxy of ideas."
            </span>
          </h1>
          <p className="max-w-xl text-base text-slate-300/85 md:text-xl">
            I blend design, animation, and modern web tech to build interfaces that
            feel smooth, focused, and a little bit cosmic.
          </p>
          <div className="pt-2">
            <a
              href={resumeFilePath}
              download="Angad-Rahangdale-Resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center rounded-lg bg-sky-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-600"
            >
              ⬇ Download Resume
            </a>
          </div>
        </div>

        <div className="hero-image-wrap">
          <div className="hero-image-frame">
            <img
              src={AngadImg}
              alt="Angad Rahangdale portrait"
              className="hero-avatar"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

function CertificateModal({ certificate, onClose }) {
  if (!certificate) return null

  const handleDownload = () => {
    const link = document.createElement('a')
    link.href = certificate.image
    link.download = `${certificate.title}.png`
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm">
      <div className="relative max-w-4xl w-full bg-slate-900 rounded-xl shadow-2xl overflow-hidden max-h-[90vh] overflow-y-auto">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-300 hover:text-white text-2xl z-10 bg-slate-800/80 hover:bg-slate-700 rounded-full w-10 h-10 flex items-center justify-center transition-colors"
        >
          ✕
        </button>

        <div className="space-y-6 p-5 sm:p-6 md:p-10">
          <img
            src={certificate.image}
            alt={certificate.title}
            className="w-full rounded-lg object-cover"
          />

          <div className="space-y-4">
            <h2 className="text-2xl font-semibold text-slate-50 sm:text-3xl md:text-4xl">
              {certificate.title}
            </h2>
            <p className="text-base leading-relaxed text-slate-300/90 md:text-xl">
              {certificate.description}
            </p>
          </div>

          <div className="flex flex-col gap-3 pt-4 sm:flex-row sm:gap-4">
            <button
              onClick={handleDownload}
              className="w-full rounded-lg bg-sky-500 px-6 py-3 font-semibold text-white transition-colors hover:bg-sky-600 sm:w-auto"
            >
              ⬇ Download Certificate
            </button>
            <button
              onClick={onClose}
              className="w-full rounded-lg bg-slate-700 px-6 py-3 font-semibold text-white transition-colors hover:bg-slate-600 sm:w-auto"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

function App() {
  const [activeSection, setActiveSection] = useState('home')
  const [selectedCertificate, setSelectedCertificate] = useState(null)

  const homeRef = useRef(null)
  const projectsRef = useRef(null)
  const skillsRef = useRef(null)
  const certificatesRef = useRef(null)
  const journeyRef = useRef(null)
  const aboutRef = useRef(null)
  const contactRef = useRef(null)

  const sectionRefs = {
    home: homeRef,
    projects: projectsRef,
    skills: skillsRef,
    certificates: certificatesRef,
    journey: journeyRef,
    about: aboutRef,
    contact: contactRef,
  }

  const handleNavClick = (sectionKey) => {
    setActiveSection(sectionKey)
    const targetRef = sectionRefs[sectionKey]
    if (targetRef && targetRef.current) {
      targetRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <div className="relative min-h-screen overflow-hidden bg-slate-950 text-slate-50">
      <div className="galaxy-backdrop" />

      <div className="relative z-10 flex min-h-screen flex-col">
        {/* Top navbar */}
        <header className="navbar-shell">
          <div className="navbar-inner">
            <div className="navbar-left">
              <div className="navbar-brand">Angad</div>
              <nav className="flex items-center gap-3">
                <ProjectsNavItem
                  active={activeSection === 'projects'}
                  onClick={() => handleNavClick('projects')}
                />
                <SkillsNavItem
                  active={activeSection === 'skills'}
                  onClick={() => handleNavClick('skills')}
                />
                <CertificatesNavItem
                  active={activeSection === 'certificates'}
                  onClick={() => handleNavClick('certificates')}
                />
                <JourneyNavItem
                  active={activeSection === 'journey'}
                  onClick={() => handleNavClick('journey')}
                />
              </nav>
            </div>

            <div className="navbar-right">
              <nav className="flex items-center gap-3">
                <HomeNavItem
                  active={activeSection === 'home'}
                  onClick={() => handleNavClick('home')}
                />
                <AboutNavItem
                  active={activeSection === 'about'}
                  onClick={() => handleNavClick('about')}
                />
                <ContactNavItem
                  active={activeSection === 'contact'}
                  onClick={() => handleNavClick('contact')}
                />
              </nav>
            </div>
          </div>
        </header>

        {/* Center content */}
        <main className="flex-1 px-4 pb-10 pt-2 sm:px-6 lg:px-10">
          <div className="mx-auto flex w-full max-w-5xl flex-col gap-14 sm:gap-20">
            <HeroSection sectionRef={homeRef} />

            <section ref={projectsRef} className="space-y-4">
              <h2 className="text-3xl font-semibold text-slate-50">Projects</h2>
              <p className="text-base text-slate-300/85 md:text-lg">
                A selection of projects that blend clean UI, responsive layouts, and
                real-world problem solving. Each build focuses on clarity,
                performance, and code that is easy to extend.
              </p>
              <div className="project-marquee-shell">
                <div className="project-marquee-track">
                  {[...projects, ...projects].map((project, index) => (
                    <article key={`${project.id}-${index}`} className="project-card">
                      <div className="project-image-shell">
                        <img
                          src={project.image}
                          alt={project.title}
                          className="project-image"
                        />
                      </div>
                      <div className="project-body">
                        <h3 className="project-title">{project.title}</h3>
                        <p className="project-description">{project.description}</p>
                      </div>
                      <div className="project-footer">
                        <a
                          href="https://github.com/AngadRahangdale1"
                          target="_blank"
                          rel="noreferrer"
                          className="project-github-link"
                          aria-label="Visit GitHub profile"
                        >
                          <FiGithub className="project-github-icon" />
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="project-browse-button"
                        >
                          Browse
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            </section>

            <section ref={skillsRef} className="space-y-4">
              <h2 className="text-3xl font-semibold text-slate-50">Skills</h2>
              <p className="max-w-2xl text-base font-medium text-slate-200 md:text-lg">
        Technologies and tools I&apos;ve been working with for 3+ years to
         design, build, and ship fast, reliable web experiences — from
         clean user interfaces to full‑stack applications.
        </p>
              <div className="skills-marquee-shell">
                <div className="skills-marquee-track">
                  {[...skills, ...skills].map(({ id, label, Icon }, index) => (
                    <div key={`${id}-${index}`} className="skill-card">
                      <div className="skill-icon-wrap">
                        <Icon className="skill-icon" />
                      </div>
                      <span className="skill-label">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section ref={certificatesRef} className="space-y-4">
              <h2 className="text-3xl font-semibold text-slate-50">Certificates</h2>
              <p className="text-base text-slate-300/85 md:text-lg">
                Key certifications and achievements that back my skills.
              </p>
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4 mt-8">
                {certificates.map((cert) => (
                  <div key={cert.id} className="certificate-card group flex flex-col h-full">
                    <div className="certificate-image-wrapper overflow-hidden rounded-lg bg-slate-800 h-48">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="certificate-image w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <div className="certificate-content mt-4 space-y-3 flex flex-col flex-1">
                      <h3 className="certificate-title text-lg font-semibold text-slate-50">
                        {cert.title}
                      </h3>
                      <p className="certificate-description text-sm text-slate-300/80 leading-relaxed flex-1">
                        {cert.description}
                      </p>
                      <button
                        onClick={() => setSelectedCertificate(cert)}
                        className="w-full mt-4 px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white font-semibold rounded-lg transition-colors"
                      >
                        View Certificate
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <CertificateModal
              certificate={selectedCertificate}
              onClose={() => setSelectedCertificate(null)}
            />

            <section ref={journeyRef} className="space-y-8">
              <div>
                <h2 className="text-3xl font-semibold text-slate-50">Journey</h2>
                <p className="text-base text-slate-300/85 md:text-lg mt-2">
                  Timeline of how I started, what I've learned, and where I'm heading.
                </p>
              </div>

              <div className="relative">
                <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-sky-500 via-purple-500 to-pink-500 hidden md:block"></div>

                <div className="hidden md:flex md:flex-col md:gap-10">
                  {Array.from({ length: Math.ceil(journeyTimeline.length / 2) }).map((_, rowIndex) => {
                    const leftItem = journeyTimeline[rowIndex * 2]
                    const rightItem = journeyTimeline[rowIndex * 2 + 1]

                    return (
                      <div key={`journey-row-${rowIndex}`} className="relative grid grid-cols-[1fr_auto_1fr] items-start gap-8">
                        <div className="flex justify-end pr-8">
                          {leftItem && (
                            <div className="timeline-card w-full max-w-sm">
                              <div className={`bg-gradient-to-br ${leftItem.color} p-0.5 rounded-xl`}>
                                <div className="bg-slate-900 rounded-[10px] p-5 space-y-3">
                                  <div className="flex items-center gap-3">
                                    <span className="text-3xl">{leftItem.icon}</span>
                                    <div>
                                      <p className="text-sm text-sky-300 font-semibold">{leftItem.phase}</p>
                                      <p className="text-xs text-slate-400">{leftItem.period}</p>
                                    </div>
                                  </div>
                                  <h3 className="text-lg font-bold text-white">{leftItem.title}</h3>
                                  <p className="text-sm text-slate-300 leading-relaxed">{leftItem.description}</p>
                                  <div className="flex flex-wrap gap-2 pt-2">
                                    {leftItem.highlights.map((highlight, idx) => (
                                      <span key={idx} className="px-3 py-1 bg-slate-800 text-xs text-sky-300 rounded-full border border-sky-500/30">
                                        {highlight}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>

                        <div className="flex flex-col items-center pt-6">
                          <div className={`w-6 h-6 rounded-full bg-gradient-to-r ${leftItem?.color || rightItem?.color} border-4 border-slate-950 shadow-lg shadow-sky-500/50 relative z-10`}></div>
                        </div>

                        <div className="flex justify-start pl-8">
                          {rightItem && (
                            <div className="timeline-card w-full max-w-sm">
                              <div className={`bg-gradient-to-br ${rightItem.color} p-0.5 rounded-xl`}>
                                <div className="bg-slate-900 rounded-[10px] p-5 space-y-3">
                                  <div className="flex items-center gap-3">
                                    <span className="text-3xl">{rightItem.icon}</span>
                                    <div>
                                      <p className="text-sm text-sky-300 font-semibold">{rightItem.phase}</p>
                                      <p className="text-xs text-slate-400">{rightItem.period}</p>
                                    </div>
                                  </div>
                                  <h3 className="text-lg font-bold text-white">{rightItem.title}</h3>
                                  <p className="text-sm text-slate-300 leading-relaxed">{rightItem.description}</p>
                                  <div className="flex flex-wrap gap-2 pt-2">
                                    {rightItem.highlights.map((highlight, idx) => (
                                      <span key={idx} className="px-3 py-1 bg-slate-800 text-xs text-sky-300 rounded-full border border-sky-500/30">
                                        {highlight}
                                      </span>
                                    ))}
                                  </div>
                                </div>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    )
                  })}
                </div>

                <div className="md:hidden space-y-6">
                  {journeyTimeline.map((item, index) => (
                    <div key={item.id} className="flex gap-4">
                      <div className="flex flex-col items-center">
                        <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${item.color} flex items-center justify-center text-lg flex-shrink-0`}>
                          {item.icon}
                        </div>
                        {index < journeyTimeline.length - 1 && (
                          <div className="w-1 h-16 bg-gradient-to-b from-sky-500 to-transparent mt-2"></div>
                        )}
                      </div>

                      <div className="pb-4 pt-1 flex-1">
                        <div className={`bg-gradient-to-br ${item.color} p-0.5 rounded-lg`}>
                          <div className="bg-slate-900 rounded-md p-4 space-y-2">
                            <p className="text-xs text-sky-300 font-semibold">{item.phase}</p>
                            <p className="text-xs text-slate-400">{item.period}</p>
                            <h3 className="text-base font-bold text-white">{item.title}</h3>
                            <p className="text-xs text-slate-300 leading-relaxed">{item.description}</p>
                            <div className="flex flex-wrap gap-1 pt-2">
                              {item.highlights.map((highlight, idx) => (
                                <span key={idx} className="px-2 py-0.5 bg-slate-800 text-xs text-sky-300 rounded-full border border-sky-500/30">
                                  {highlight}
                                </span>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            <section ref={aboutRef} className="about-section">
              <div className="about-wheel-header">
                <h2 className="about-heading">About Me</h2>
                <p className="about-lead">
                  My journey combines education, real project execution, internship impact,
                  certifications, leadership, and continuous upskilling in modern full-stack development.
                </p>
              </div>

              <div className="about-wheel-stage">
                <div className="about-core-card">
                  <p className="about-core-tag">Angad Rahangdale</p>
                  <h3 className="about-core-title">Developer Journey Hub</h3>
                  <p className="about-core-text">
                    Building reliable full-stack products with clean UI, strong logic,
                    and measurable impact through modern web technologies.
                  </p>
                </div>

                <div className="about-wheel-orbit">
                  {aboutWheelSections.map((item, index) => {
                    const angle = (360 / aboutWheelSections.length) * index

                    return (
                      <div
                        key={item.id}
                        className="about-wheel-node"
                        style={{
                          transform: `rotate(${angle}deg) translate(var(--orbit-radius)) rotate(-${angle}deg)`,
                        }}
                      >
                        <article className="about-wheel-card">
                          <div className="about-wheel-card-head">
                            <span className="about-wheel-icon">{item.icon}</span>
                            <h4>{item.title}</h4>
                          </div>
                          <p>{item.detail}</p>
                        </article>
                      </div>
                    )
                  })}
                </div>
              </div>
            </section>

            <section ref={contactRef} className="contact-section space-y-4 mb-10">
              <h2 className="text-3xl font-semibold text-slate-50">Contact</h2>
              <p className="text-base text-slate-300/85 md:text-lg">
                Let&apos;s connect. Drop a message or reach out on your preferred platform.
              </p>
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-[320px_1fr]">
                <article className="rounded-2xl border border-slate-700/60 bg-slate-900/60 p-5 sm:p-6">
                  <div className="flex flex-col items-center text-center">
                    <img
                      src={AngadImg}
                      alt="Angad Rahangdale"
                      className="h-28 w-28 rounded-full border-2 border-sky-500/70 object-cover shadow-lg shadow-sky-500/20"
                    />
                    <h3 className="mt-4 text-xl font-semibold text-slate-100">Angad Rahangdale</h3>
                    <p className="mt-1 text-sm text-slate-300/85">Full-Stack Developer</p>
                  </div>

                  <div className="mt-5 space-y-3">
                    <a
                      href="https://github.com/AngadRahangdale1"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-500 hover:text-sky-300"
                    >
                      <FiGithub className="text-base" />
                      GitHub
                    </a>
                    <a
                      href="https://www.linkedin.com/in/angad-rahangdale-2b9ab5281/"
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-500 hover:text-sky-300"
                    >
                      <FiLinkedin className="text-base" />
                      LinkedIn
                    </a>
                    <a
                      href="mailto:angadkummar82@gmail.com"
                      className="flex items-center gap-3 rounded-lg border border-slate-700 bg-slate-950/70 px-4 py-3 text-sm text-slate-200 transition-colors hover:border-sky-500 hover:text-sky-300"
                    >
                      <FiMail className="text-base" />
                      angadkummar82@gmail.com
                    </a>
                  </div>
                </article>

                <div className="max-w-2xl">
                  <Form />
                </div>
              </div>
            </section>
          </div>
        </main>

        <footer className="site-footer border-t border-slate-800/80 bg-slate-950/80 px-4 py-10 sm:px-6 lg:px-10">
          <div className="footer-grid mx-auto grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-3">
            <div className="footer-block space-y-3">
              <h3 className="text-lg font-semibold text-slate-100">Angad Portfolio</h3>
              <p className="text-sm leading-relaxed text-slate-300/80">
                Full-stack focused developer building reliable and modern web experiences.
              </p>
            </div>

            <div className="footer-block space-y-3">
              <h3 className="text-lg font-semibold text-slate-100">Quick Links</h3>
              <div className="footer-links flex flex-wrap gap-2">
                {['home', 'projects', 'skills', 'about', 'contact'].map((section) => (
                  <button
                    key={section}
                    type="button"
                    onClick={() => handleNavClick(section)}
                    className="rounded-md border border-slate-700 px-3 py-1.5 text-sm capitalize text-slate-200 transition-colors hover:border-sky-500 hover:text-sky-300"
                  >
                    {section}
                  </button>
                ))}
              </div>
            </div>

            <div className="footer-block space-y-3">
              <h3 className="text-lg font-semibold text-slate-100">Contact</h3>
              <p className="text-sm text-slate-300/90">Use the contact form above to send a direct message.</p>
              <a
                href="https://github.com/AngadRahangdale1"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 text-sm text-slate-300/90 transition-colors hover:text-sky-300"
              >
                <FiGithub className="text-base" />
                GitHub Profile
              </a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}

export default App