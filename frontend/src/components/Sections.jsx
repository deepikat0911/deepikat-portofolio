import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Award,
  Briefcase,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  Rocket,
  Sparkles,
  Trophy
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa6';
import { me, projects, certs } from '../data';
import Modal from './Modal';
import { sendMessage } from '../services/contact';

const Section = ({ id, eyebrow, title, children, className = '' }) => <section id={id} className={`content-section ${className}`}><div className="section-inner"><div className="section-heading"><span>{eyebrow || 'DISCOVER'}</span><h2>{title}<i> ✦</i></h2></div>{children}</div></section>;
const TagList = ({ items = [] }) => <div className="tag-list">{items.map(tag => <span className="tech-tag" key={tag}>{tag}</span>)}</div>;
const ExternalLink = ({ href, children, primary = false }) => href ? <a className={primary ? 'small-link primary-link' : 'small-link'} href={href} target="_blank" rel="noreferrer">{children}<ArrowUpRight size={14}/></a> : null;

export function About() {
  return <Section id="about" eyebrow="A LITTLE INTRODUCTION" title="About me" className="section-about">
    <div className="about-grid"><div className="about-art"><div className="about-orbit"/><div className="about-icon"><GraduationCap size={76}/></div><span className="art-label">LEARN · BUILD · GROW</span></div>
      <div className="about-copy"><p className="lead-copy">Full Stack Developer</p><p>I'm Deepika, a Computer Science and Engineering (Data Science) student pursuing my B.E. at AMC Engineering College, Bengaluru.  I develop responsive web applications using React.js and build backend solutions with Node.js, Express.js and PostgreSQL. Through hands-on projects, I have worked on API integration,database management and full-stack application development. I'm passionate about problem-solving and continuously improving my software development skills.</p>
        <div className="about-facts"><span><GraduationCap/> AMC Engineering College</span><span><MapPin/> Bengaluru, India</span><span><Sparkles/> Current CGPA: 9.1 </span></div>
        <TagList items={['Full-stack development', 'Frontend development', 'Backend development', 'Problem-solving']}/>
      </div></div>
  </Section>;
}

const skillGroups = [
  { name: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Tailwind CSS'] },
  { name: 'Backend', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { name: 'Database', items: ['PostgreSQL', 'Neon'] },
  { name: 'Programming', items: ['Java', 'Python', 'C'] },
  { name: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman', 'Vercel'] }
];
export function Skills() {
  return <Section id="skills" eyebrow="MY TOOLKIT" title="Technologies & Skills" className="section-skills">
    <div className="skills-scene"><div className="skills-core"><Code2 size={36}/><span>TECH<br/>STACK</span></div><div className="skills-orbit orbit-one"/><div className="skills-orbit orbit-two"/>
      {['Java', 'Python', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'JavaScript', 'Git & GitHub'].map((name, i) => <motion.span key={name} className={`skill-float skill-${i}`} whileHover={{ scale: 1.12, z: 30, rotateX: 8, rotateY: -8 }}>{name}</motion.span>)}
    </div>
    <div className="skill-groups">{skillGroups.map(group => <div className="skill-row" key={group.name}><h3>{group.name}</h3><TagList items={group.items}/></div>)}</div>
  </Section>;
}

function ProjectCard({ project, index, onDetails }) {
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const handleMove = e => { const r = e.currentTarget.getBoundingClientRect(); setTilt({ x: ((e.clientY-r.top)/r.height-.5)*-8, y: ((e.clientX-r.left)/r.width-.5)*8 }); };
  return <motion.article className="project-card" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .15 }} transition={{ delay: index*.08 }} onMouseMove={handleMove} onMouseLeave={() => setTilt({ x: 0, y: 0 })} style={{ transform: `perspective(1000px) rotateX(${tilt.x}deg) rotateY(${tilt.y}deg)` }}>
    <div className="project-image-wrap"><img src={project.img} alt={`${project.name} application preview`} loading="lazy"/><span className="live-indicator"><i/> Project</span></div>
    <div className="project-body"><span className="project-index">0{index+1} / FEATURED PROJECT</span><h3>{project.name}</h3><p>{project.text}</p><TagList items={project.stack}/><div className="project-actions"><ExternalLink href={project.live} primary>Live demo</ExternalLink><ExternalLink href={project.code}>GitHub</ExternalLink><button className="text-action" onClick={() => onDetails(project)}>Details <ArrowUpRight size={14}/></button></div></div>
  </motion.article>;
}
export function Projects() {
  const [selected, setSelected] = useState(null);
  return <Section id="projects" eyebrow="SELECTED WORK" title="Things I've built" className="section-projects"><div className="projects-grid">{projects.map((project, i) => <ProjectCard key={project.name} project={project} index={i} onDetails={setSelected}/>)}</div>
    {selected && <Modal onClose={() => setSelected(null)}><div className="detail-modal"><img src={selected.img} alt={`${selected.name} preview`}/><span className="project-index">PROJECT OVERVIEW</span><h3>{selected.name}</h3><p>{selected.text}</p><h4>Key features</h4><ul>{selected.features.map(feature => <li key={feature}>{feature}</li>)}</ul><TagList items={selected.stack}/><div className="project-actions"><ExternalLink href={selected.live} primary>Open live project</ExternalLink><ExternalLink href={selected.code}>View source code</ExternalLink></div></div></Modal>}
  </Section>;
}

export function Journey() {
  const milestones = [{ year: '2025', text: 'Started engineering' }, { year: '2026', text: 'Built full-stack development projects' }, { year: '2026', text: 'Completed CodeAlpha internship' }, { year: '2027', text: 'Focused on advanced development and placement preparation' }, { year: '2029', text: 'Expected graduation' }];
  return <>
    <Section id="experience" eyebrow="WHERE I'VE LEARNED" title="Experience" className="section-experience"><div className="experience-card"><div className="experience-icon"><Briefcase size={30}/></div><div><span className="project-index">COMPLETED INTERNSHIP</span><h3>Full Stack Developer Intern · CodeAlpha</h3><p>Worked on full-stack application development, frontend and backend integration, REST APIs, PostgreSQL, and deployment.</p><TagList items={['React', 'Node.js', 'Express.js', 'PostgreSQL', 'REST APIs']}/><div className="project-actions"><ExternalLink href={projects[0]?.live}>SyncSpace</ExternalLink><ExternalLink href={projects[1]?.live}>ConnectSphere</ExternalLink></div></div></div></Section>

    <Section id="education" eyebrow="MY ACADEMIC PATH" title="Education">

  <div className="education-card">
    <GraduationCap size={34}/>
    <div>
      <h3>B.E. Computer Science and Engineering (Data Science)</h3>
      <p>AMC Engineering College · Bengaluru</p>
      <strong>CGPA 9.1      · Expected graduation 2029</strong>
    </div>
  </div>
      
  <div className="education-card">
    <GraduationCap size={34}/>
    <div>
      <h3>Pre-University (PUC) · PCMC</h3>
      <p>Loyola Composite PU College · Bengaluru</p>
      <strong>92.8%      · 2023 - 2025</strong>
    </div>
  </div>

   </Section>

      <Section id="achievements" eyebrow="MILESTONES & MOMENTUM" title="My journey" className="section-journey"><div className="journey-layout"><div className="timeline">{milestones.map((item, i) => <motion.div className="timeline-item" key={`${item.year}-${i}`} initial={{ opacity: 0, x: -15 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: i*.08 }}><span className="timeline-dot"/><strong>{item.year}</strong><p>{item.text}</p></motion.div>)}</div><div className="rocket-art"><Rocket size={100}/><span>KEEP<br/>MOVING<br/>FORWARD</span></div></div>
      <div className="stats-grid">{[{icon:Trophy,value:'9.1',label:'CGPA'},{icon:Code2,value:'3',label:'Featured projects'},{icon:Briefcase,value:'1',label:'Internship'},{icon:Award,value:'5+',label:'HackerRank certificates'}].map(({icon:Icon,value,label},i)=><motion.div className="stat-card" key={label} whileHover={{ y:-8, rotateX:6, rotateY:-5 }} transition={{ type:'spring', stiffness:240 }}><Icon/><strong>{value}</strong><span>{label}</span></motion.div>)}</div>
    </Section>
  </>;
}

export function Certificates() {
  const [selected, setSelected] = useState(null);
  const [paused, setPaused] = useState(false);
  const trackRef = useRef(null);
  useEffect(() => {
    const track = trackRef.current; if (!track) return;
    let frame, previous = 0;
    const step = time => { if (!previous) previous = time; const delta = time-previous; previous = time; if (!paused && track.scrollWidth > track.clientWidth) { const halfway = track.scrollWidth/2; track.scrollLeft += delta*.045; if (track.scrollLeft >= halfway) track.scrollLeft -= halfway; } frame = requestAnimationFrame(step); };
    frame = requestAnimationFrame(step); return () => cancelAnimationFrame(frame);
  }, [paused]);
  const move = direction => trackRef.current?.scrollBy({ left: direction*360, behavior: 'smooth' });
  return <Section id="certificates" eyebrow="CONTINUOUS LEARNING" title="Certificates" className="section-certificates"><div className="certificate-toolbar"><p>Learning, building and growing — one milestone at a time.</p><div><button className="round-control" onClick={() => move(-1)} aria-label="Previous certificates">←</button><button className="round-control" onClick={() => move(1)} aria-label="Next certificates">→</button><button className="autoplay-control" onClick={() => setPaused(v => !v)}>{paused ? '▶ Resume' : 'Ⅱ Pause'}</button></div></div>
    <div className="certificate-marquee" ref={trackRef} onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}><div className="certificate-track">{[...certs, ...certs].map((cert, i) => <button className="certificate-card" key={`${cert.title}-${i}`} type="button" tabIndex={i < certs.length ? 0 : -1} aria-hidden={i >= certs.length} onClick={() => setSelected(cert)}><div className="certificate-image"><img src={cert.img} alt={cert.title} loading="lazy"/></div><strong>{cert.title}</strong><span>View certificate ↗</span></button>)}</div></div>
    {selected && <Modal onClose={() => setSelected(null)}><div className="certificate-modal"><h3>{selected.title}</h3><img src={selected.img} alt={selected.title}/>{selected.verify && <ExternalLink href={selected.verify} primary>Verify certificate</ExternalLink>}</div></Modal>}
  </Section>;
}

export function Contact() {
  const [status, setStatus] = useState({});
  const submit = async e => { e.preventDefault(); const form = e.currentTarget; setStatus({ busy:true, message:'Sending your message…' }); try { await sendMessage(Object.fromEntries(new FormData(form))); form.reset(); setStatus({ message:'Message sent. Thank you for reaching out!' }); } catch (error) { setStatus({ message:error.message === 'Failed to fetch' ? 'Could not reach the server. Please email me instead.' : error.message }); } };
  const fieldClass = 'contact-field';
  return <Section id="contact" eyebrow="LET'S BUILD SOMETHING" title="Get in touch" className="section-contact"><div className="contact-layout"><div className="contact-intro"><p className="lead-copy">Have an idea, opportunity or project in mind? Let's connect.</p><a className="contact-email" href={`mailto:${me.email}`}>{me.email}<ArrowUpRight/></a><div className="contact-socials"><a href={me.linkedin} target="_blank" rel="noreferrer"><FaLinkedin/> LinkedIn</a><a href={me.github} target="_blank" rel="noreferrer"><FaGithub/> GitHub</a></div><div className="contact-orbit"><Mail size={42}/></div></div>
    <form className="contact-form" onSubmit={submit}><label>Name<input className={fieldClass} name="name" required minLength="2" maxLength="80" placeholder="Your name"/></label><label>Email<input className={fieldClass} name="email" type="email" required minLength="5" maxLength="120" placeholder="you@example.com"/></label><label>Subject<input className={fieldClass} name="subject" required minLength="3" maxLength="150" placeholder="What would you like to discuss?"/></label><label>Message<textarea className={fieldClass} name="message" rows="4" required minLength="10" maxLength="3000" placeholder="Write your message..."/></label><input name="website" tabIndex="-1" autoComplete="off" className="honeypot"/><button className="button-primary" disabled={status.busy}>Send message <ArrowUpRight size={17}/></button><p className="form-status" role="status">{status.message}</p></form></div></Section>;
}
