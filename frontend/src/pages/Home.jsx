import { useEffect } from 'react';
import Hero from '../components/Hero';
import { About, Skills, Projects, Journey, Certificates, Contact } from '../components/Sections';
export default function Home() {
  useEffect(() => { if (window.location.hash) requestAnimationFrame(() => document.querySelector(window.location.hash)?.scrollIntoView({ behavior: 'smooth' })); }, []);
  return <><Hero/><About/><Skills/><Projects/><Journey/><Certificates/><Contact/></>;
}
