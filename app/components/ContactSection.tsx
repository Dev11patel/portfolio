'use client'

import { useEffect, useRef } from 'react'

const socials = [
  { label: 'Email', value: 'pdev7678@gmail.com', href: 'mailto:pdev7678@gmail.com' },
  { label: 'LinkedIn', value: 'linkedin.com/in/d13-patel', href: 'https://www.linkedin.com/in/d13-patel' },
  { label: 'GitHub', value: 'github.com/Dev11patel', href: 'https://github.com/Dev11patel' },
]

export default function ContactSection() {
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
      { threshold: 0.12 }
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
    <section ref={sectionRef} id="contact" style={{ padding: '5rem 0 7rem' }}>
      <div className="reveal">
        <p style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '0.75rem' }}>
          Contact
        </p>
        <h2 style={{ fontSize: '22px', fontWeight: 400, color: '#fff', marginBottom: '0.5rem' }}>
          Let&apos;s work together.
        </h2>
        <p style={{ fontSize: '15px', color: 'rgba(255,255,255,0.5)', lineHeight: 1.7, maxWidth: '480px' }}>
          Open to full-time roles, internships, and interesting engineering problems. Feel free to reach out through any of the channels below.
        </p>
      </div>

      <div className="reveal" style={{ marginTop: '2.5rem', display: 'flex', flexDirection: 'column', gap: '1px', background: 'rgba(255,255,255,0.06)', border: '0.5px solid rgba(255,255,255,0.06)', borderRadius: '12px', overflow: 'hidden' }}>
        {socials.map(s => (
          <a key={s.label} href={s.href}
            target={s.href.startsWith('http') ? '_blank' : undefined}
            rel="noopener noreferrer"
            style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem 1.5rem', background: '#0a0a0a', textDecoration: 'none', transition: 'background 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.background = '#111')}
            onMouseLeave={e => (e.currentTarget.style.background = '#0a0a0a')}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
              <span style={{ fontSize: '11px', letterSpacing: '0.08em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', minWidth: '64px' }}>
                {s.label}
              </span>
              <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.75)' }}>
                {s.value}
              </span>
            </div>
            <span style={{ fontSize: '14px', color: 'rgba(255,255,255,0.2)' }}>↗</span>
          </a>
        ))}
      </div>
    </section>
  )
}