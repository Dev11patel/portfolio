'use client'

import { useEffect, useRef, useState } from 'react'

const projects = [
  {
    title: 'Diesel Power-Split Hybrid EV',
    summary: 'Modeled a novel hybrid powertrain architecture, optimizing fuel economy across standard drive cycles.',
    tags: ['MATLAB/Simulink', 'Python', 'Control Logic'],
    role: 'Powertrain Simulation Engineer',
    details: [
      'Redesigned power-split hybrid architecture into a parallel model in MATLAB/Simulink with custom rule-based torque-split logic and dynamic shift mapping in C/Python.',
      'Validated against EPA city/highway cycles, achieving a 9.5 MPG improvement over baseline.',
      'Developed Python post-processing scripts to automate drive cycle result extraction and comparison across 3+ simulation configurations, reducing analysis time by ~50%.',
    ],
  },
  {
    title: 'Human Powered Vehicle — Body & Systems',
    summary: 'Led chassis and body subsystem design for a competition HPV — stress analysis, ergonomics, and fabrication.',
    tags: ['SolidWorks', 'SysML', 'Siemens Jack', 'FEA'],
    role: 'Structure & Vehicle Dynamics Engineer',
    details: [
      'Designed a lightweight aluminium body subsystem in SolidWorks meeting 5 defined structural and ergonomic requirements, achieving target weight within a 10% margin while passing all load case validations.',
      'Validated rider ergonomics across 3 body profiles and 4 use-case scenarios in Siemens Jack.',
      'Identified and resolved 2 critical visibility and ingress constraint violations before physical build.',
    ],
  },
  {
    title: 'Speed-Adaptive Headlamp Control',
    summary: 'Embedded control system for dynamic headlamp angle adjustment based on vehicle speed.',
    tags: ['Arduino', 'Embedded C++', 'Sensors', 'Control Systems'],
    role: 'Team Lead',
    details: [
      'Designed and validated an Arduino-based adaptive headlamp system in embedded C++ with real-time speed-sensor feedback.',
      'Achieved correct beam switching across 5 tested speed thresholds with 100% actuation accuracy.',
      'Validated across 3 hardware test configurations, confirming production viability at an estimated 60% lower cost than existing adaptive headlamp solutions.',
    ],
  },
]

type Project = typeof projects[0]

function Modal({ project, onClose }: { project: Project, onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [onClose])

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed', inset: 0, zIndex: 500,
        background: 'rgba(0,0,0,0.75)',
        backdropFilter: 'blur(8px)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: '2rem',
        animation: 'fadeIn 0.2s ease',
      }}
    >
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: '#111',
          border: '0.5px solid rgba(255,255,255,0.1)',
          borderRadius: '16px',
          maxWidth: '560px',
          width: '100%',
          overflow: 'hidden',
          animation: 'slideUp 0.25s ease',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        {/* Image placeholder — replace with <img src="/your-image.jpg"> when ready */}
        <div style={{
          width: '100%', height: '220px',
          background: 'linear-gradient(135deg, #1a1030 0%, #0d0b20 100%)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexDirection: 'column', gap: '8px',
          borderBottom: '0.5px solid rgba(255,255,255,0.07)',
        }}>
          <span style={{ fontSize: '36px', opacity: 0.15 }}>🖼</span>
          <span style={{ fontSize: '12px', color: 'rgba(255,255,255,0.2)' }}>Project image coming soon</span>
        </div>

        {/* Content */}
        <div style={{ padding: '1.75rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
            <h3 style={{ fontSize: '18px', fontWeight: 500, color: '#fff', lineHeight: 1.3, maxWidth: '440px' }}>
              {project.title}
            </h3>
            <button
              onClick={onClose}
              style={{
                background: 'none', border: 'none',
                color: 'rgba(255,255,255,0.65)', fontSize: '20px',
                cursor: 'pointer', padding: '0 0 0 1rem', lineHeight: 1,
              }}
            >
              ×
            </button>
          </div>

          <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)', marginBottom: '1rem' }}>
            {project.role}
          </p>

          <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '1.5rem' }}>
            {project.tags.map(tag => (
              <span key={tag} style={{
                fontSize: '11px', padding: '2px 9px', borderRadius: '999px',
                border: '0.5px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.65)',
              }}>
                {tag}
              </span>
            ))}
          </div>

          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            {project.details.map((d, i) => (
              <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '16px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.65 }}>
                <span style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0, marginTop: '2px' }}>—</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0 } to { opacity: 1 } }
        @keyframes slideUp { from { transform: translateY(16px); opacity: 0 } to { transform: translateY(0); opacity: 1 } }
      `}</style>
    </div>
  )
}

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [active, setActive] = useState<Project | null>(null)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return
    const reveals = section.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(e => {
          if (e.isIntersecting) {
            const el = e.target as HTMLElement
            el.style.opacity = '1'
            el.style.transform = 'translateY(0)'
          }
        })
      },
      { threshold: 0.12 }
    )
    reveals.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
      el.style.transition = `opacity 0.7s ease ${i * 0.08}s, transform 0.7s ease ${i * 0.08}s`
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="projects" style={{ padding: '5rem 0' }}>
      <div className="reveal">
        <p style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '0.75rem' }}>
          Projects
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: 400, color: '#fff', marginBottom: '1.25rem' }}>
          Selected work.
        </h2>
      </div>

      <div
        className="reveal"
        style={{
          display: 'grid', gap: '1px',
          background: 'rgba(255,255,255,0.06)',
          border: '0.5px solid rgba(255,255,255,0.06)',
          borderRadius: '12px', overflow: 'hidden',
        }}
      >
        {projects.map(p => (
          <div
            key={p.title}
            onClick={() => setActive(p)}
            style={{
              background: '#0a0a0a', padding: '1.25rem 1.5rem',
              display: 'flex', justifyContent: 'space-between',
              alignItems: 'flex-start', gap: '1rem',
              cursor: 'pointer', transition: 'background 0.2s',
            }}
            onMouseEnter={e => (e.currentTarget.style.background = '#111')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0a0a0a')}
          >
            <div>
              <h3 style={{ fontSize: '15px', fontWeight: 400, color: '#fff', marginBottom: '4px' }}>
                {p.title}
              </h3>
              <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.65)', lineHeight: 1.5, marginBottom: '10px' }}>
                {p.summary}
              </p>
              <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap' }}>
                {p.tags.map(tag => (
                  <span key={tag} style={{
                    fontSize: '11px', padding: '2px 9px', borderRadius: '999px',
                    border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)',
                  }}>
                    {tag}
                  </span>
                ))}
              </div>
            </div>
            <span style={{ fontSize: '16px', color: 'rgba(255,255,255,0.2)', flexShrink: 0, transition: 'color 0.2s' }}>
              ↗
            </span>
          </div>
        ))}
      </div>

      {active && <Modal project={active} onClose={() => setActive(null)} />}
    </section>
  )
}