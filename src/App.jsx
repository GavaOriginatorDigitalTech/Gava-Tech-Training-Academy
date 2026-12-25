import { useState } from 'react'
import {
  ArrowDownRight, ArrowRight, ArrowUpRight, BarChart3, BookOpen,
  Check, ChevronDown, Code2, Database, GraduationCap, Laptop,
  Menu, MonitorCog, Network, Send, ShieldCheck, Sparkles, X,
} from 'lucide-react'

const courses = [
  {
    number: '01',
    title: 'Salesforce Administration',
    category: 'CRM & business systems',
    description: 'Learn how to organise customer information, manage users, customise records and support everyday business processes in Salesforce.',
    skills: ['CRM fundamentals', 'Users and permissions', 'Objects and automation'],
    icon: Network,
    tone: 'blue',
  },
  {
    number: '02',
    title: 'Microsoft Power Platform',
    category: 'Low-code development',
    description: 'Explore how connected Microsoft tools can help teams build simple apps, automate tasks and turn information into useful insights.',
    skills: ['Power Apps', 'Power Automate', 'Power BI foundations'],
    icon: MonitorCog,
    tone: 'gold',
  },
  {
    number: '03',
    title: 'Data Analytics',
    category: 'Data & reporting',
    description: 'Build a foundation in working with data, understanding patterns and presenting information clearly for better decisions.',
    skills: ['Data preparation', 'Spreadsheets', 'Reports and dashboards'],
    icon: BarChart3,
    tone: 'mint',
  },
  {
    number: '04',
    title: 'Web Development',
    category: 'Digital creation',
    description: 'Understand the building blocks of the web and learn how websites are structured, styled and made responsive.',
    skills: ['HTML and CSS', 'JavaScript basics', 'Responsive layouts'],
    icon: Code2,
    tone: 'lavender',
  },
  {
    number: '05',
    title: 'IT Fundamentals',
    category: 'Technology foundations',
    description: 'Develop a practical understanding of computers, operating systems, networks, troubleshooting and digital safety.',
    skills: ['Computer essentials', 'Networking basics', 'IT support principles'],
    icon: Laptop,
    tone: 'peach',
  },
  {
    number: '06',
    title: 'CRM Systems & Automation',
    category: 'Business technology',
    description: 'Discover how customer processes fit together and how digital workflows can reduce repetitive administration.',
    skills: ['Customer journeys', 'Workflow mapping', 'Process improvement'],
    icon: Database,
    tone: 'blue',
  },
]

const steps = [
  { n: '01', title: 'Choose a learning path', body: 'Explore the course areas and identify the skills you want to develop.' },
  { n: '02', title: 'Ask us about the details', body: 'Get information about availability, learning format, requirements and fees.' },
  { n: '03', title: 'Plan your next step', body: 'Review the course information before deciding whether to register.' },
]

const faqs = [
  ['Are the courses currently open for registration?', 'Course availability and upcoming intake dates will be confirmed directly. Send an enquiry and we can share the latest information.'],
  ['Do I need previous IT experience?', 'Some learning paths are suitable for beginners, while others may benefit from basic computer knowledge. Ask about the entry requirements for the course you are interested in.'],
  ['Will I receive an accredited qualification?', 'Accreditation and certification status have not been published. Please confirm the exact course outcome and any recognised accreditation before enrolling.'],
  ['How much do the courses cost?', 'Fees depend on the course and delivery arrangements. Request the latest course information for current pricing.'],
]

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [openFaq, setOpenFaq] = useState(0)
  const [selectedCourse, setSelectedCourse] = useState('')

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="announcement">
        <span className="announcement-dot" />
        Practical digital learning starts with a clear next step.
        <a href="#courses">Explore learning paths <ArrowUpRight size={13} /></a>
      </div>

      <header className="site-header">
        <a className="brand" href="#home" aria-label="Gava Tech Training Academy home" onClick={closeMenu}>
          <span className="brand-mark">G<span>.</span></span>
          <span className="brand-copy"><strong>GAVA TECH</strong><small>TRAINING ACADEMY</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#courses" onClick={closeMenu}>Courses</a>
          <a href="#approach" onClick={closeMenu}>How it works</a>
          <a href="#faq" onClick={closeMenu}>FAQs</a>
          <a className="nav-cta" href="#contact" onClick={closeMenu}>Enquire now <ArrowUpRight size={15} /></a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-grid" aria-hidden="true" />
          <div className="hero-content">
            <div className="eyebrow light"><span /> LEARN. BUILD. MOVE FORWARD.</div>
            <h1>Make technology<br />work <em>for you.</em></h1>
            <p className="hero-lead">Practical learning for a digital world. Build useful skills, understand the tools businesses rely on and take your next step with confidence.</p>
            <div className="hero-actions">
              <a className="button button-gold" href="#courses">Explore courses <ArrowUpRight size={17} /></a>
              <a className="text-link light-link" href="#about">Get to know us <ArrowDownRight size={16} /></a>
            </div>
            <div className="hero-note"><span className="note-line" /> A learning space for curious minds and growing skills.</div>
          </div>
          <div className="hero-art" aria-label="Abstract illustration representing connected digital skills">
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="orbit orbit-three" />
            <div className="art-core"><span>G</span><small>DIGITAL<br />SKILLS</small></div>
            <div className="float-card card-code"><Code2 size={18} /><span>CREATE</span></div>
            <div className="float-card card-data"><BarChart3 size={18} /><span>ANALYSE</span></div>
            <div className="float-card card-connect"><Network size={18} /><span>CONNECT</span></div>
            <div className="art-caption">YOUR NEXT CHAPTER<br /><b>STARTS HERE ↗</b></div>
          </div>
          <div className="hero-bottom"><span>01 / A PRACTICAL START</span><span>GAVA TECH TRAINING ACADEMY</span></div>
        </section>

        <section className="intro section-pad" id="about">
          <div className="section-kicker">01 — THE ACADEMY</div>
          <div className="intro-layout">
            <h2>Technology is changing.<br /><em>Your skills can too.</em></h2>
            <div className="intro-copy">
              <p>Gava Tech Training Academy focuses on making digital learning more approachable, practical and connected to the needs of modern work.</p>
              <p>From customer systems and data to websites and everyday IT, our learning paths focus on the tools and ideas that help people and organisations work smarter and move forward.</p>
              <a className="text-link dark-link" href="#approach">See how learning works <ArrowUpRight size={16} /></a>
            </div>
          </div>
          <div className="value-strip">
            <div><BookOpen size={20} /><span><b>Clear foundations</b><small>Understand the why, not just the clicks.</small></span></div>
            <div><Laptop size={20} /><span><b>Relevant tools</b><small>Explore technology used in modern work.</small></span></div>
            <div><ShieldCheck size={20} /><span><b>Honest guidance</b><small>Know the course details before you commit.</small></span></div>
          </div>
        </section>

        <section className="courses-section section-pad" id="courses">
          <div className="section-heading">
            <div><div className="section-kicker">02 — LEARNING PATHS</div><h2>Find your <em>starting point.</em></h2></div>
            <p>Explore the academy's learning areas. Select a course to include it in your enquiry.</p>
          </div>
          <div className="course-grid">
            {courses.map((course) => {
              const Icon = course.icon
              const active = selectedCourse === course.title
              return (
                <article className={`course-card tone-${course.tone} ${active ? 'selected' : ''}`} key={course.number}>
                  <div className="course-top"><span>{course.number} / 06</span><span className="course-icon"><Icon size={21} /></span></div>
                  <div className="course-category">{course.category}</div>
                  <h3>{course.title}</h3>
                  <p>{course.description}</p>
                  <ul>{course.skills.map(skill => <li key={skill}><Check size={14} />{skill}</li>)}</ul>
                  <button className="course-select" onClick={() => { setSelectedCourse(active ? '' : course.title); document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' }) }}>
                    {active ? 'Selected for enquiry' : 'Ask about this course'} <ArrowUpRight size={16} />
                  </button>
                </article>
              )
            })}
          </div>
          <p className="course-disclaimer">Learning areas are indicative. Confirm course availability, delivery, entry requirements, fees and outcomes directly before making a decision.</p>
        </section>

        <section className="approach-section section-pad" id="approach">
          <div className="approach-intro">
            <div className="section-kicker light-kicker">03 — A CLEARER WAY TO START</div>
            <h2>Good learning<br />begins with <em>a plan.</em></h2>
            <p>No guesswork. Start with the course area that interests you, ask the right questions and make an informed decision.</p>
            <a className="button button-outline" href="#contact">Talk to the academy <ArrowUpRight size={16} /></a>
          </div>
          <div className="steps-list">
            {steps.map(step => <div className="step-row" key={step.n}><span className="step-number">{step.n}</span><div><h3>{step.title}</h3><p>{step.body}</p></div><ArrowUpRight className="step-arrow" size={19} /></div>)}
          </div>
        </section>

        <section className="honesty-section section-pad">
          <div className="honesty-icon"><Sparkles size={22} /></div>
          <div><div className="section-kicker">BUILT ON CLARITY</div><h2>Know what you're signing up for.</h2><p>Before registration, ask for the course outline, total fees, schedule, delivery format, entry requirements and the exact certificate or qualification (if any) offered. We believe those details should be clear from the start.</p></div>
        </section>

        <section className="faq-section section-pad" id="faq">
          <div className="faq-heading"><div className="section-kicker">04 — GOOD TO KNOW</div><h2>Questions, <em>answered.</em></h2><p>Get clear answers about availability, entry requirements, fees and course outcomes before you enrol.</p></div>
          <div className="faq-list">
            {faqs.map(([question, answer], index) => <div className={openFaq === index ? 'faq-item active' : 'faq-item'} key={question}>
              <button onClick={() => setOpenFaq(openFaq === index ? -1 : index)} aria-expanded={openFaq === index}><span>{question}</span><ChevronDown size={18} /></button>
              {openFaq === index && <p>{answer}</p>}
            </div>)}
          </div>
        </section>

        <section className="contact-section section-pad" id="contact">
          <div className="contact-orb" aria-hidden="true" />
          <div className="section-kicker light-kicker">05 — YOUR NEXT STEP</div>
          <div className="contact-layout">
            <div><h2>Curious about<br />what's <em>possible?</em></h2><p>Tell us which learning path interests you. We'll help you find out what is available and what to expect before you make a decision.</p></div>
            <div className="contact-card">
              <span className="contact-card-label">START A CONVERSATION</span>
              <h3>Let's talk about<br />your learning goals.</h3>
              <a className="button button-gold contact-button" href={`https://wa.me/27706797350?text=${encodeURIComponent(`Hello Gava Tech Training Academy. I would like more information about ${selectedCourse || 'your training courses'}.`)}`} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={17} /></a>
              <span className="contact-small">No obligation. Ask for course details first.</span><a className="contact-email" href={`mailto:kabelo.gopane01@gmail.com?subject=${encodeURIComponent('Gava Tech Training Academy enquiry')}&body=${encodeURIComponent(`Hello Gava Tech Training Academy. I would like more information about ${selectedCourse || 'your training courses'}.`)}`}>Or email the academy <ArrowUpRight size={14} /></a>
            </div>
          </div>
          <div className="contact-foot"><span>GAVA TECH TRAINING ACADEMY</span><span>SKILLS FOR WHAT'S NEXT.</span></div>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home"><span className="brand-mark">G<span>.</span></span><span className="brand-copy"><strong>GAVA TECH</strong><small>TRAINING ACADEMY</small></span></a>
        <p>Practical digital learning. Clear next steps.</p>
        <span className="copyright">© {new Date().getFullYear()} Gava Tech Training Academy</span>
        <a className="back-top" href="#home">Back to top ↑</a>
      </footer>
    </div>
  )
}

export default App