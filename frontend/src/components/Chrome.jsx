import { useEffect, useState } from 'react';
import { motion, useScroll } from 'framer-motion';
import { ArrowUp, Menu, X, Zap } from 'lucide-react';
import useCursor from '../hooks/useCursor';

const nav = ['About', 'Skills', 'Projects', 'Experience', 'Achievements', 'Certificates', 'Contact'];

export default function Chrome() {
  const [open, setOpen] = useState(false);
  const [top, setTop] = useState(false);
  const [loading, setLoading] = useState(true);
  const { scrollYProgress } = useScroll();
  const cursor = useCursor();

  useEffect(() => {
    const onScroll = () => setTop(window.scrollY > 500);
    window.addEventListener('scroll', onScroll, { passive: true });
    const timer = window.setTimeout(() => setLoading(false), 850);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(timer);
    };
  }, []);

  return <>
    {loading && <motion.div className="preloader" initial={{ opacity: 1 }} exit={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <motion.div className="preloader-mark" initial={{ scale: .6, rotate: -15 }} animate={{ scale: 1, rotate: 0 }} transition={{ type: 'spring', stiffness: 150 }}>DT<span>.</span></motion.div>
      <p>INITIALIZING CREATIVE MODE</p><div className="loader-line"><span /></div>
    </motion.div>}
    <div ref={cursor} className="cursor-orb" aria-hidden="true" />
    <motion.div className="scroll-progress" style={{ scaleX: scrollYProgress }} />
    <header className="site-header">
      <a className="brand" href="#home" aria-label="Deepika home">DT<span>✦</span></a>
      <button className="mobile-menu" onClick={() => setOpen(v => !v)} aria-label="Toggle navigation">{open ? <X /> : <Menu />}</button>
      <nav className={open ? 'nav-links nav-open' : 'nav-links'}>
        {nav.map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={() => setOpen(false)}>{item}</a>)}
      </nav>
      <a className="header-cta" href="#contact">Let's connect <Zap size={15} /></a>
    </header>
    {top && <button className="back-top" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} aria-label="Back to top"><ArrowUp /></button>}
  </>;
}
