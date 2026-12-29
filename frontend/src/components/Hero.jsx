
import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight, Code2, Github, Linkedin, Mail } from 'lucide-react';
import { me } from '../data';

export default function Hero() {
  const [note, setNote] = useState('');

  const resume = async () => {
    try {
      const response = await fetch('/resume.pdf', { method: 'HEAD' });

      if (!response.ok || !response.headers.get('content-type')?.includes('pdf')) {
        return setNote('Resume PDF is not uploaded yet.');
      }

      const a = document.createElement('a');
      a.href = '/resume.pdf';
      a.download = 'Deepika_T_Resume.pdf';
      a.click();
    } catch {
      setNote('Resume PDF is not available yet.');
    }
  };

  return (
    <section id="home" className="hero-section">
      <div className="hero-grid-bg" />
      <div className="hero-glow glow-one" />
      <div className="hero-glow glow-two" />

      <div className="hero-layout">

        {/* LEFT SIDE - INTRODUCTION */}
        <motion.div
          className="hero-copy"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15 }}
        >
          <span className="eyebrow">
            <span className="status-dot" />
            Welcome to my portfolio
          </span>

          <h1>Deepika <span>T</span><i>✦</i></h1>

          <h2><em>Full Stack Developer</em></h2>

          <p className="hero-tagline">
            Developing responsive web applications using modern frontend
            and backend technologies. Passionate about building practical
            solutions and continuously improving technical skills.
            <span>✧</span>
          </p>

          <div className="hero-actions">
            <a className="button-primary" href="#projects">
              Explore my work <ArrowUpRight size={17} />
            </a>

            <button className="button-ghost" onClick={resume}>
              <ArrowDown size={16} /> Resume
            </button>
          </div>

          <p className="hero-note" role="status">{note}</p>

          <div className="social-links">
            <a href={me.github} target="_blank" rel="noreferrer" aria-label="GitHub">
              <Github />
            </a>

            <a href={me.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn">
              <Linkedin />
            </a>

            <a href={`mailto:${me.email}`} aria-label="Email">
              <Mail />
            </a>
          </div>
        </motion.div>

        {/* RIGHT SIDE - EXISTING PROFILE PHOTO */}
        <div className="hero-visual">
          <motion.div
            className="orbit orbit-a"
            animate={{ rotate: 360 }}
            transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            className="orbit orbit-b"
            animate={{ rotate: -360 }}
            transition={{ duration: 22, repeat: Infinity, ease: 'linear' }}
          />

          <motion.div
            className="portrait-stage"
            initial={{ opacity: 0, scale: 0.88, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="portrait-halo" />
            <img src="/photo.webp" alt="Portrait of Deepika T." />
          </motion.div>

          <motion.div
            className="float-chip chip-code"
            animate={{ y: [0, -13, 0], rotate: [0, 4, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
          >
            <Code2 />
            <span>Build with purpose</span>
          </motion.div>

          <motion.div
            className="float-chip chip-react"
            animate={{ y: [0, 12, 0], rotate: [0, -5, 0] }}
            transition={{ duration: 6, repeat: Infinity }}
          >
            <span>✳</span> Developer
          </motion.div>

          <motion.div
            className="float-chip chip-idea"
            animate={{ y: [0, -9, 0] }}
            transition={{ duration: 4.5, repeat: Infinity }}
          >
            Dream<br />Code<br />Build ✦
          </motion.div>
        </div>

      </div>

      <a href="#about" className="scroll-cue">
        SCROLL TO EXPLORE <span>↓</span>
      </a>
    </section>
  );
}
