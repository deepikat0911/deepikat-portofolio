import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail, Terminal as TerminalIcon, X } from 'lucide-react';
import { me } from '../data';

const commands = {
  help: ['Available commands:', 'about      — Learn more about me', 'projects   — Explore my work', 'skills     — View my tech stack', 'contact    — Start a conversation'],
  about: ['I am Deepika, a Computer Science and Engineering (Data Science) student.', 'I enjoy building practical, user-friendly full-stack applications.'],
  projects: ['Featured work:', 'SyncSpace · Real-time communication', 'ConnectSphere · Social connection platform', 'QueueLess · Campus canteen management'],
  skills: ['Java · Python · C · JavaScript', 'React · Node.js · Express · PostgreSQL', 'Git · GitHub · Postman · Vercel'],
  contact: ['Email: deepikatt0911@gmail.com', 'LinkedIn: linkedin.com/in/deepika-t-283439381']
};

function MiniTerminal() {
  const [value, setValue] = useState('');
  const [history, setHistory] = useState([{ command: 'help', lines: commands.help }]);
  const run = (e) => {
    e.preventDefault();
    const command = value.trim().toLowerCase();
    if (!command) return;
    setHistory(old => [...old.slice(-3), { command, lines: commands[command] || [`Command not found: ${command}`, 'Try: help, about, projects, skills, contact'] }]);
    setValue('');
  };
  return <div className="terminal-card">
    <div className="terminal-top"><div className="window-dots"><i/><i/><i/></div><span>deepika@portfolio:~</span><TerminalIcon size={16}/></div>
    <div className="terminal-output" aria-live="polite">
      {history.map((entry, i) => <div key={i} className="terminal-entry"><p><b>$</b> {entry.command}</p>{entry.lines.map(line => <p key={line}>{line}</p>)}</div>)}
    </div>
    <form className="terminal-input" onSubmit={run}><span>$</span><input value={value} onChange={e => setValue(e.target.value)} aria-label="Terminal command" placeholder="type a command and press enter" /></form>
  </div>;
}

export default function Hero() {
  const [note, setNote] = useState('');
  const resume = async () => {
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' });
      if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) return setNote('Resume PDF is not uploaded yet.');
      const a = document.createElement('a'); a.href = '/resume.pdf'; a.download = 'Deepika_T_Resume.pdf'; a.click();
    } catch { setNote('Resume PDF is not available yet.'); }
  };
  return <section id="home" className="hero-section">
    <div className="hero-grid-bg" />
    <div className="hero-glow glow-one"/><div className="hero-glow glow-two"/>
    <div className="hero-layout">
      <motion.div className="hero-copy" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .75, delay: .15 }}>
        <span className="eyebrow"><span className="status-dot"/> Welcome to my portfolio</span>
        <h1>Deepika <span>T</span><i>✦</i></h1>
        <h2><em>Full Stack Developer</em></h2>
        <p className="hero-tagline">Developing responsive web applications using modern frontend and backend technologies. Passionate about building practical solutions and continuously improving technical skills.<span>✧</span></p>
        <div className="hero-actions"><a className="button-primary" href="#projects">Explore my work <ArrowUpRight size={17}/></a><button className="button-ghost" onClick={resume}><ArrowDown size={16}/> Resume</button></div>
        <p className="hero-note" role="status">{note}</p>
        <div className="social-links"><a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github/></a><a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin/></a><a href={`mailto:${me.email}`} aria-label="Email"><Mail/></a></div>
      </motion.div>
      <div className="hero-visual">
        <motion.div className="orbit orbit-a" animate={{ rotate: 360 }} transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}/>
        <motion.div className="orbit orbit-b" animate={{ rotate: -360 }} transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}/>
        <motion.div className="portrait-stage" initial={{ opacity: 0, scale: .88, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: .8, delay: .25 }}>
          <div className="portrait-halo"/><img src="/photo.webp" alt="Portrait of Deepika T." />
        </motion.div>
        <motion.div className="float-chip chip-code" animate={{ y: [0, -13, 0], rotate: [0, 4, 0] }} transition={{ duration: 5, repeat: Infinity }}><Code2/><span>Build with purpose</span></motion.div>
        <motion.div className="float-chip chip-react" animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }} transition={{ duration: 6, repeat: Infinity }}><span>✳</span> Developer</motion.div>
        <motion.div className="float-chip chip-idea" animate={{ y: [0, -9, 0] }} transition={{ duration: 4.5, repeat: Infinity }}>Dream<br/>Code<br/>Build ✦</motion.div>
      </div>
      <MiniTerminal />
    </div>
    <a href="#about" className="scroll-cue">SCROLL TO EXPLORE <span>↓</span></a>
  </section>;
}
