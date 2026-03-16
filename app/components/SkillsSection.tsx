'use client'

import { useEffect, useRef } from 'react'

const skills = [
  'MATLAB / Simulink',
  'C / C++',
  'Python',
  'CAN / LIN / SPI',
  'AUTOSAR',
  'RTOS',
  'ROS',
  'dSPACE',
  'HIL Testing',
  'Model-based Design',
  'State-space Control',
  'PID Tuning',
  'Git',
  'SolidWorks',
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reveals = section.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(entries => {
      entries.forEach(e => {
        if (e.isIntersecting) {
          (e.target as HTMLElement).style.opacity = '1';
          (e.target as HTMLElement).style.transform = 'translateY(0)'
        }
      })
    }, { threshold: 0.12 })
    reveals.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
      el.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="skills" style={{ padding: '5rem 0' }}>
      <div className="reveal">
        <p style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '0.75rem' }}>
          Skills
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: 400, color: '#fff' }}>
          What I work with.
        </h2>
      </div>

      <div className="reveal" style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginTop: '1.25rem' }}>
        {skills.map(skill => (
          <span
            key={skill}
            style={{
              fontSize: '12px',
              padding: '5px 14px',
              border: '0.5px solid rgba(255,255,255,0.1)',
              borderRadius: '999px',
              color: 'rgba(255,255,255,0.75)',
              transition: 'border-color 0.18s, color 0.18s, transform 0.18s',
              cursor: 'default',
            }}
            onMouseEnter={e => {
              const el = e.currentTarget
              el.style.borderColor = 'rgba(255,255,255,0.35)'
              el.style.color = '#fff'
              el.style.transform = 'scale(1.05)'
            }}
            onMouseLeave={e => {
              const el = e.currentTarget
              el.style.borderColor = 'rgba(255,255,255,0.1)'
              el.style.color = 'rgba(255,255,255,0.75)'
              el.style.transform = 'scale(1)'
            }}
          >
            {skill}
          </span>
        ))}
      </div>
    </section>
  )
}