'use client'

import { useEffect, useState } from 'react'

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 200,
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '0 2.5rem',
      height: '56px',
      transition: 'background 0.4s, border-color 0.4s',
      background: scrolled ? 'rgba(10,10,10,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(12px)' : 'none',
      borderBottom: scrolled ? '0.5px solid rgba(255,255,255,0.07)' : '0.5px solid transparent',
    }}>
      <span style={{ fontSize: '16px', fontWeight: 500, letterSpacing: '0.04em', color: '#fff' }}>
        Dev Patel
      </span>
      <div style={{ display: 'flex', gap: '2rem' }}>
        {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map(link => (
          <a key={link} href={`#${link.toLowerCase()}`} style={{
            fontSize: '15px',
            color: 'rgba(255,255,255,0.7)',
            textDecoration: 'none',
            transition: 'color 0.2s',
          }}
          onMouseEnter={e => (e.currentTarget.style.color = '#fff')}
          onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.7)')}
          >
            {link}
          </a>
        ))}
      </div>
    </nav>
  )
}