import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Certificates from './components/Certificates';
import ResumeSection from './components/ResumeSection';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Greeting from './components/Greeting';
import CursorGlow from './components/CursorGlow';
import { motion, AnimatePresence } from 'framer-motion';

const FadeIn = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function App() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && <Greeting onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8 }}>
          <CursorGlow />
          <Navbar />
          <main>
            <Hero />
            <FadeIn><About /></FadeIn>
            <FadeIn><Skills /></FadeIn>
            <FadeIn><Experience /></FadeIn>
            <FadeIn><Projects /></FadeIn>
            <FadeIn><Certificates /></FadeIn>
            <FadeIn><ResumeSection /></FadeIn>
            <FadeIn><Contact /></FadeIn>
          </main>
          <Footer />
        </motion.div>
      )}
    </>
  );
}

export default App;
