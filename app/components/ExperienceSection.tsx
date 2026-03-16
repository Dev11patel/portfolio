'use client'

import { useEffect, useRef } from 'react'

const experience = [
  {
    company: 'Autonomous Depot Operations / M-City — University of Michigan',
    role: 'Controls & Scheduling Engineer',
    date: 'Aug – Dec 2025',
    location: 'Ann Arbor, MI',
    tags: ['Python', 'C++', 'MATLAB', 'Simulink', 'FSM', 'Path Planning'],
    bullets: [
      'Engineered kinematic bicycle vehicle models and FSM-based supervisory control in MATLAB/Simulink and C++ for multi-vehicle depot coordination, implementing occupancy-grid cost maps across 5 station types to eliminate deadlock and collision scenarios.',
      'Developed Python automation scripts to batch-run simulation scenarios and parse result logs, cutting manual analysis time by ~70% and expanding edge-case scheduling coverage.',
      'Implemented FSM supervisory control logic coordinating vehicle routing and station scheduling, achieving 100% successful task completion across the final test suite.',
    ],
  },
  {
    company: 'Landmark Honda',
    role: 'Diagnostics & Systems Intern',
    date: 'Sept – Dec 2023',
    location: 'Ahmedabad, India',
    tags: ['OBD-II', 'Python', 'Root Cause Analysis'],
    bullets: [
      'Developed Python scripts to automate fault log extraction and parsing from OBD-II diagnostic sessions across 2 vehicle platforms, reducing manual data processing time by ~40%.',
      'Built a structured diagnostic data pipeline correlating fault codes, sensor signals, and service records, reducing average root-cause identification time by 30% across 10+ recurring failures.',
    ],
  },
  {
    company: 'Dev Infrastructure',
    role: 'Project Manager',
    date: 'Jan 2022 – Aug 2023',
    location: 'Ahmedabad, India',
    tags: ['Python', 'Systems Thinking', 'C++'],
    bullets: [
      'Built Python scripts to automate manpower utilization tracking and schedule optimization across 3+ concurrent engineering projects, reducing planning overhead by ~30%.',
      'Designed quality-controlled workflow frameworks and compliance checklists across a 10+ person team, maintaining zero missed major milestones throughout tenure.',
    ],
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)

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
      { threshold: 0.1 }
    )
    reveals.forEach((el, i) => {
      el.style.opacity = '0'
      el.style.transform = 'translateY(28px)'
      el.style.transition = `opacity 0.7s ease ${i * 0.1}s, transform 0.7s ease ${i * 0.1}s`
      observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="experience" style={{ padding: '5rem 0' }}>
      <div className="reveal">
        <p style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '0.75rem' }}>
          Experience
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: 400, color: '#fff', marginBottom: '2rem' }}>
          Where I have worked.
        </h2>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.06)', borderRadius: '12px', overflow: 'hidden' }}>
        {experience.map((job) => (
          <div
            key={job.company}
            className="reveal"
            style={{ background: '#0a0a0a', padding: '1.5rem', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#0f0f0f')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0a0a0a')}
          >
            {/* Header */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '1rem', marginBottom: '0.5rem', flexWrap: 'wrap' }}>
              <div>
                <h3 style={{ fontSize: '15px', fontWeight: 500, color: '#fff', marginBottom: '2px' }}>
                  {job.role}
                </h3>
                <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.65)' }}>
                  {job.company}
                </p>
              </div>
              <div style={{ textAlign: 'right', flexShrink: 0 }}>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.3)' }}>{job.date}</p>
                <p style={{ fontSize: '12px', color: 'rgba(255,255,255,0.25)' }}>{job.location}</p>
              </div>
            </div>

            {/* Tags */}
            <div style={{ display: 'flex', gap: '5px', flexWrap: 'wrap', marginBottom: '1rem' }}>
              {job.tags.map(tag => (
                <span key={tag} style={{ fontSize: '11px', padding: '2px 9px', borderRadius: '999px', border: '0.5px solid rgba(255,255,255,0.1)', color: 'rgba(255,255,255,0.35)' }}>
                  {tag}
                </span>
              ))}
            </div>

            {/* Bullets */}
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {job.bullets.map((b, i) => (
                <li key={i} style={{ display: 'flex', gap: '10px', fontSize: '15px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.6 }}>
                  <span style={{ color: 'rgba(255,255,255,0.2)', flexShrink: 0, marginTop: '2px' }}>—</span>
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}