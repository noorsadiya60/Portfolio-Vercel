'use client'
import { useEffect, useState } from 'react'

const roles = [
  'DevOps Lead',
  'Cloud Engineer',
  'Infrastructure Architect',
  'CI/CD Specialist',
  'Kubernetes Expert',
]

const stats = [
  { value: '8+', label: 'Years Experience' },
  { value: '50%', label: 'Faster Provisioning' },
  { value: '40%', label: 'Faster Deployments' },
  { value: '99.9%', label: 'Uptime SLA' },
]

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [isDeleting, setIsDeleting] = useState(false)
  const [charIndex, setCharIndex] = useState(0)

  useEffect(() => {
    const current = roles[roleIndex]
    const speed = isDeleting ? 60 : 110

    const timer = setTimeout(() => {
      if (!isDeleting && charIndex < current.length) {
        setDisplayed(current.slice(0, charIndex + 1))
        setCharIndex(charIndex + 1)
      } else if (!isDeleting && charIndex === current.length) {
        setTimeout(() => setIsDeleting(true), 1800)
      } else if (isDeleting && charIndex > 0) {
        setDisplayed(current.slice(0, charIndex - 1))
        setCharIndex(charIndex - 1)
      } else {
        setIsDeleting(false)
        setRoleIndex((roleIndex + 1) % roles.length)
      }
    }, speed)

    return () => clearTimeout(timer)
  }, [charIndex, isDeleting, roleIndex])

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center grid-bg overflow-hidden"
    >
      {/* Ambient blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-[#00d4ff]/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#4f8ef7]/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Floating dots */}
      {[...Array(6)].map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full bg-[#00d4ff] opacity-20"
          style={{
            width: `${4 + i * 2}px`,
            height: `${4 + i * 2}px`,
            top: `${15 + i * 12}%`,
            left: `${8 + i * 14}%`,
            animation: `float ${4 + i}s ease-in-out infinite`,
            animationDelay: `${i * 0.5}s`,
          }}
        />
      ))}

      <div className="relative z-10 max-w-6xl mx-auto px-6 pt-24 pb-16 text-center">
        {/* Terminal badge */}
        <div className="inline-flex items-center gap-2 bg-[#0d1117] border border-[rgba(0,212,255,0.2)] rounded-full px-4 py-1.5 mb-8">
          <span className="w-2 h-2 rounded-full bg-[#00ff88] animate-pulse" />
          <span className="font-mono text-xs text-[#8b949e]">Available for opportunities</span>
        </div>

        {/* Name */}
        <h1 className="text-5xl md:text-7xl font-black tracking-tight mb-4 leading-tight">
          <span className="text-[#e6edf3]">Noor </span>
          <span
            className="text-transparent bg-clip-text animate-gradient"
            style={{
              backgroundImage: 'linear-gradient(90deg, #00d4ff, #4f8ef7, #00ff88, #00d4ff)',
            }}
          >
            Sadiya
          </span>
        </h1>

        {/* Typewriter role */}
        <div className="h-10 md:h-12 flex items-center justify-center mb-6">
          <span className="font-mono text-xl md:text-2xl text-[#00d4ff] font-medium">
            {displayed}
            <span className="cursor-blink text-[#00d4ff]">|</span>
          </span>
        </div>

        {/* Summary */}
        <p className="max-w-2xl mx-auto text-[#8b949e] text-base md:text-lg leading-relaxed mb-10">
          DevOps/Cloud Engineer with{' '}
          <span className="text-[#e6edf3] font-semibold">8+ years of expertise</span> in cloud
          infrastructure, CI/CD automation, and infrastructure as code. Specializing in{' '}
          <span className="text-[#00d4ff]">AWS, Kubernetes, Terraform</span>, and scalable DevOps
          practices.
        </p>

        {/* CTAs */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-16">
          <a
            href="#experience"
            className="px-6 py-3 bg-[#00d4ff] text-[#060912] font-bold font-mono text-sm rounded hover:bg-[#22e0ff] transition-all duration-200 shadow-lg shadow-[#00d4ff]/20"
          >
            View Experience
          </a>
          <a
            href="#contact"
            className="px-6 py-3 border border-[rgba(0,212,255,0.4)] text-[#00d4ff] font-mono text-sm rounded hover:bg-[#00d4ff]/10 transition-all duration-200"
          >
            Get In Touch
          </a>
          <a
            href="https://www.linkedin.com/in/noorsadiya"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 border border-[rgba(139,148,158,0.3)] text-[#8b949e] font-mono text-sm rounded hover:border-[rgba(0,212,255,0.4)] hover:text-[#00d4ff] transition-all duration-200"
          >
            LinkedIn
          </a>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-3xl mx-auto">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-[#0d1117]/60 border border-[rgba(0,212,255,0.1)] rounded-lg p-4 card-hover glow-border"
            >
              <div className="text-2xl md:text-3xl font-black text-[#00d4ff] glow-text mb-1">
                {stat.value}
              </div>
              <div className="font-mono text-xs text-[#8b949e]">{stat.label}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <a
        href="#about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-[#8b949e] hover:text-[#00d4ff] transition-colors"
      >
        <span className="font-mono text-xs">scroll</span>
        <div className="w-px h-8 bg-gradient-to-b from-[#8b949e] to-transparent" />
      </a>
    </section>
  )
}
