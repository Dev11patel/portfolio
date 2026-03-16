'use client'

import { motion } from 'framer-motion'
import Nav from './components/Nav'
import HeroSection from './components/HeroSection'
import AboutSection from './components/AboutSection'
import ExperienceSection from './components/ExperienceSection'
import ProjectsSection from './components/ProjectsSection'
import SkillsSection from './components/SkillsSection'
import ContactSection from './components/ContactSection'

export default function Home() {
  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8, ease: 'easeOut' }}
    >
      <Nav />
      <HeroSection />
      <div style={{ maxWidth: '760px', margin: '0 auto', padding: '0 2rem' }}>
        <AboutSection />
        <hr style={{ border: 'none', borderTop: '0.5px solid rgba(255,255,255,0.07)' }} />
        <ExperienceSection />
        <hr style={{ border: 'none', borderTop: '0.5px solid rgba(255,255,255,0.07)' }} />
        <ProjectsSection />
        <hr style={{ border: 'none', borderTop: '0.5px solid rgba(255,255,255,0.07)' }} />
        <SkillsSection />
        <hr style={{ border: 'none', borderTop: '0.5px solid rgba(255,255,255,0.07)' }} />
        <ContactSection />
      </div>
      <footer style={{
        textAlign: 'center', padding: '1.5rem',
        fontSize: '12px', color: 'rgba(255,255,255,0.18)',
        borderTop: '0.5px solid rgba(255,255,255,0.06)',
      }}>
        Built with Next.js · Dev Patel · 2026
      </footer>
    </motion.main>
  )
}