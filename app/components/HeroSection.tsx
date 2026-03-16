'use client'

import { useEffect, useRef } from 'react'

const PHRASES = [
  'Building what moves the world.',
  'Controls. Simulation. Embedded.',
  'Engineering at the edge.',
]

export default function HeroSection() {
  const typedRef = useRef<HTMLSpanElement>(null)
  const heroNameRef = useRef<HTMLDivElement>(null)
  const heroRoleRef = useRef<HTMLDivElement>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const photoBgRef = useRef<HTMLDivElement>(null)
  const scrollHintRef = useRef<HTMLDivElement>(null)

  // Typing effect
  useEffect(() => {
    const el = typedRef.current
    if (!el) return
    let pi = 0, ci = 0, deleting = false, wait = 0
    let timer: ReturnType<typeof setTimeout>

    const tick = () => {
      const phrase = PHRASES[pi]
      if (wait > 0) { wait--; timer = setTimeout(tick, 50); return }
      if (!deleting && ci <= phrase.length) {
        el.textContent = phrase.slice(0, ci++)
        timer = setTimeout(tick, ci === phrase.length + 1 ? (wait = 55, 80) : 52)
      } else if (deleting && ci >= 0) {
        el.textContent = phrase.slice(0, ci--)
        timer = setTimeout(tick, ci < 0 ? (pi = (pi + 1) % PHRASES.length, ci = 0, deleting = false, wait = 15, 80) : 28)
      } else {
        deleting = true
        timer = setTimeout(tick, 1400)
      }
    }
    const t = setTimeout(tick, 600)
    return () => { clearTimeout(t); clearTimeout(timer) }
  }, [])

  // Hero entry fade-ins
  useEffect(() => {
    const fadeIn = (el: HTMLElement | null, delay: number) => {
      if (!el) return
      el.style.transition = 'opacity 0.7s ease, transform 0.7s ease'
      setTimeout(() => { el.style.opacity = '1'; el.style.transform = 'translateY(0)' }, delay)
    }
    setTimeout(() => {
      fadeIn(document.getElementById('hero-tag'), 100)
      fadeIn(document.getElementById('hero-sub'), 500)
      fadeIn(document.getElementById('hero-btns'), 720)
    }, 200)
  }, [])

  // GSAP scroll zoom
  useEffect(() => {
    let ctx: { revert: () => void } | null = null

    const init = async () => {
      const { default: gsap } = await import('gsap')
      const { ScrollTrigger } = await import('gsap/ScrollTrigger')
      gsap.registerPlugin(ScrollTrigger)

      const container = scrollContainerRef.current
      const photoBg = photoBgRef.current
      const nameEl = heroNameRef.current
      const roleEl = heroRoleRef.current
      const hint = scrollHintRef.current
      if (!container || !photoBg || !nameEl || !roleEl) return

      ctx = gsap.context(() => {
        gsap.to(photoBg, {
          scale: 1.5,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 1.8,
          },
        })
        gsap.to([nameEl, roleEl], {
          opacity: 0,
          y: -60,
          ease: 'power2.in',
          scrollTrigger: {
            trigger: container,
            start: 'top top',
            end: '30% bottom',
            scrub: 1,
          },
        })
        if (hint) {
          gsap.to(hint, {
            opacity: 0,
            scrollTrigger: {
              trigger: container,
              start: 'top top',
              end: '8% bottom',
              scrub: 0.5,
            },
          })
        }
      })
    }

    init()
    return () => ctx?.revert()
  }, [])

  return (
    <div ref={scrollContainerRef} style={{ height: '260vh', position: 'relative' }}>
      <div style={{ position: 'sticky', top: 0, height: '100vh', overflow: 'hidden' }}>

        {/* Photo background */}
        <div
          ref={photoBgRef}
          style={{
            position: 'absolute', inset: 0,
            transformOrigin: 'center center',
            willChange: 'transform',
          }}
        >
          <img
            src="/photo.jpg"
            alt="Dev Patel"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center 15%',
            }}
          />
          {/* Dark overlay */}
          <div style={{
            position: 'absolute', inset: 0,
            background: 'linear-gradient(to bottom, rgba(0,0,0,0.08) 0%, rgba(0,0,0,0.0) 40%, rgba(0,0,0,0.6) 100%)',
          }} />
        </div>

        {/* Ambient glow */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 3,
          background: 'radial-gradient(ellipse at 50% 55%, rgba(83,74,183,0.18) 0%, transparent 65%)',
          pointerEvents: 'none',
        }} />

        {/* Text */}
        <div style={{
          position: 'absolute', inset: 0, zIndex: 10,
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
          textAlign: 'center', padding: '0 2rem',
        }}>
          <div id="hero-tag" style={{
            display: 'inline-block', fontSize: '11px',
            letterSpacing: '0.1em', textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.35)',
            border: '0.5px solid rgba(255,255,255,0.12)',
            padding: '4px 14px', borderRadius: '999px',
            marginBottom: '1.25rem', opacity: 0, transform: 'translateY(16px)',
          }}>
            Automotive Engineer · Controls & Embedded Systems
          </div>

          <div ref={heroNameRef} style={{
            fontSize: 'clamp(56px, 9vw, 110px)',
            fontWeight: 600, letterSpacing: '-0.02em',
            color: '#fff', lineHeight: 1, marginBottom: '0.4rem',
            willChange: 'transform, opacity',
          }}>
            Dev Patel
          </div>

          <div ref={heroRoleRef} style={{
            fontSize: 'clamp(18px, 2.5vw, 28px)',
            fontWeight: 300, color: 'rgba(255,255,255,0.6)',
            letterSpacing: '0.04em', minHeight: '1.4em',
            willChange: 'transform, opacity',
          }}>
            <span ref={typedRef} />
            <span style={{
              display: 'inline-block', width: '2px', height: '0.85em',
              background: '#fff', marginLeft: '2px', verticalAlign: 'middle',
              animation: 'blink 0.9s step-end infinite',
            }} />
          </div>

          <p id="hero-sub" style={{
            fontSize: '15px', color: 'rgba(255,255,255,0.65)',
            maxWidth: '420px', margin: '1.5rem auto 1.75rem',
            lineHeight: 1.7, opacity: 0, transform: 'translateY(16px)',
          }}>
            M.Eng, University of Michigan. Controls, Simulation & Embedded Systems.
          </p>

          <div id="hero-btns" style={{ display: 'flex', gap: '10px', opacity: 0, transform: 'translateY(16px)' }}>
            <a href="#projects" style={{
              fontSize: '15px', padding: '9px 22px', borderRadius: '8px',
              background: '#fff', color: '#0a0a0a', border: '0.5px solid #fff',
              textDecoration: 'none', transition: 'opacity 0.2s',
            }}>
              View my work
            </a>
            <a href="/resume.pdf" style={{
              fontSize: '15px', padding: '9px 22px', borderRadius: '8px',
              background: 'transparent', color: '#fff',
              border: '0.5px solid rgba(255,255,255,0.2)',
              textDecoration: 'none', transition: 'background 0.2s',
            }}>
              Resume ↓
            </a>
          </div>
        </div>

        {/* Scroll hint */}
        <div ref={scrollHintRef} style={{
          position: 'absolute', bottom: '2.5rem', left: '50%',
          transform: 'translateX(-50%)',
          display: 'flex', flexDirection: 'column',
          alignItems: 'center', gap: '6px', zIndex: 20,
        }}>
          <div style={{
            width: '0.5px', height: '40px',
            background: 'linear-gradient(to bottom, rgba(255,255,255,0.3), transparent)',
            animation: 'scrollline 1.8s ease-in-out infinite',
          }} />
          <span style={{ fontSize: '10px', letterSpacing: '0.12em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)' }}>
            scroll
          </span>
        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes scrollline {
          0%{transform:scaleY(0);transform-origin:top}
          50%{transform:scaleY(1);transform-origin:top}
          51%{transform:scaleY(1);transform-origin:bottom}
          100%{transform:scaleY(0);transform-origin:bottom}
        }
      `}</style>
    </div>
  )
}