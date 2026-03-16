'use client'

import { useEffect, useRef } from 'react'

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const imgFrameRef = useRef<HTMLDivElement>(null)

  // Scroll reveal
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

  // Photo scroll zoom
  useEffect(() => {
    const imgFrame = imgFrameRef.current
    if (!imgFrame) return
    const onScroll = () => {
      const rect = imgFrame.getBoundingClientRect()
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight * 0.9)))
      imgFrame.style.transform = `scale(${(1 + progress * 0.45).toFixed(3)})`
      imgFrame.style.boxShadow = `0 0 ${Math.round(progress * 36)}px rgba(83,74,183,${(progress * 0.4).toFixed(2)})`
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <section ref={sectionRef} id="about" style={{ padding: '5rem 0' }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: '1fr 160px',
        gap: '3rem',
        alignItems: 'center',
      }}>
        {/* Text */}
        <div className="reveal">
          <p style={{
            fontSize: '10px',
            letterSpacing: '0.12em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.25)',
            marginBottom: '0.75rem',
          }}>
            About
          </p>
          <h2 style={{
            fontSize: '24px',
            fontWeight: 400,
            color: '#fff',
            lineHeight: 1.3,
            marginBottom: '1rem',
          }}>
            Driven by curiosity,<br />grounded in engineering.
          </h2>
          <p style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.7,
            marginBottom: '0.75rem',
          }}>
            I'm a recent M.Eng graduate from the University of Michigan with a focus on controls, simulation, and embedded systems. I enjoy taking complex vehicle problems and turning them into clean, well-validated solutions — whether that's a supervisory controller for autonomous operations, a powertrain simulation, or a real-time embedded system.
          </p>
          <p style={{
            fontSize: '16px',
            color: 'rgba(255,255,255,0.75)',
            lineHeight: 1.7,
          }}>
            I care about the details: clear logic, tested code, and results you can measure. Currently looking for opportunities where I can contribute from day one and keep growing.
          </p>
        </div>

        {/* Photo */}
        <div className="reveal" style={{ display: 'flex', justifyContent: 'center', transitionDelay: '0.15s' }}>
          <div ref={imgFrameRef} style={{
            width: '140px',
            height: '140px',
            borderRadius: '50%',
            overflow: 'hidden',
            border: '0.5px solid rgba(255,255,255,0.1)',
            willChange: 'transform',
            transition: 'box-shadow 0.1s',
          }}>
            <img
              src="/photo.jpg"
              alt="Dev Patel"
              style={{
                width: '100%',
                height: '100%',
                objectFit: 'cover',
                objectPosition: 'center 10%',
              }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}