import { createRoot } from 'react-dom/client';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'framer-motion';
import Chrome from './components/Chrome';
import Home from './pages/Home';
import NotFound from './pages/NotFound';
import './index.css';
function App() {
  const location = useLocation();
  return <MotionConfig reducedMotion="user"><Chrome/><AnimatePresence mode="wait"><motion.main key={location.pathname} initial={{ opacity:0 }} animate={{ opacity:1 }} exit={{ opacity:0 }}><Routes location={location}><Route path="/" element={<Home/>}/><Route path="*" element={<NotFound/>}/></Routes></motion.main></AnimatePresence><footer className="site-footer"><span>© 2026 Deepika T. · Built with <b>♥</b> using React & Framer Motion</span><span>CODE · CREATE · INNOVATE ✦</span></footer></MotionConfig>;
}
createRoot(document.getElementById('root')).render(<BrowserRouter><App/></BrowserRouter>);
