'use client'
import { useState } from 'react'

const contactLinks = [
  {
    label: 'Email',
    value: 'noorsadiya60@gmail.com',
    href: 'mailto:noorsadiya60@gmail.com',
    icon: '✉️',
    color: '#00d4ff',
  },
  {
    label: 'Phone',
    value: '+91 8197457277',
    href: 'tel:+918197457277',
    icon: '📱',
    color: '#4f8ef7',
  },
  {
    label: 'LinkedIn',
    value: 'linkedin.com/in/noorsadiya',
    href: 'https://www.linkedin.com/in/noorsadiya',
    icon: '🔗',
    color: '#00ff88',
  },
  {
    label: 'Location',
    value: 'Bengaluru, India',
    href: '#',
    icon: '📍',
    color: '#a78bfa',
  },
]

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    navigator.clipboard.writeText('noorsadiya60@gmail.com')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#00d4ff] text-sm">05.</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#e6edf3]">Get In Touch</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.3)] to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Left */}
          <div>
            <h3 className="text-2xl font-bold text-[#e6edf3] mb-4">
              Let&apos;s build something{' '}
              <span className="text-transparent bg-clip-text" style={{
                backgroundImage: 'linear-gradient(90deg, #00d4ff, #4f8ef7)'
              }}>
                reliable
              </span>
            </h3>
            <p className="text-[#8b949e] leading-relaxed mb-8">
              I&apos;m open to exciting DevOps, Cloud Engineering, and infrastructure roles. Whether
              you&apos;re looking for a DevOps Lead, a cloud architect, or someone to streamline
              your delivery pipelines — let&apos;s talk.
            </p>

            <div className="space-y-4">
              {contactLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  target={link.href.startsWith('http') ? '_blank' : undefined}
                  rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  className="flex items-center gap-4 p-4 bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg card-hover group"
                >
                  <span className="text-xl">{link.icon}</span>
                  <div>
                    <p className="font-mono text-xs text-[#8b949e] mb-0.5">{link.label}</p>
                    <p
                      className="text-sm font-medium transition-colors duration-200 group-hover:text-current"
                      style={{ color: link.color }}
                    >
                      {link.value}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>

          {/* Right — Quick action card */}
          <div className="bg-[#0d1117] border border-[rgba(0,212,255,0.15)] rounded-lg p-8 glow-border">
            <div className="text-center mb-8">
              <div className="inline-flex w-16 h-16 items-center justify-center rounded-full bg-[#00d4ff]/10 border border-[rgba(0,212,255,0.3)] text-3xl mb-4">
                🚀
              </div>
              <h3 className="text-[#e6edf3] font-bold text-lg mb-2">Ready to collaborate?</h3>
              <p className="text-[#8b949e] text-sm">
                8+ years of experience in cloud, DevOps, and infrastructure is just one message away.
              </p>
            </div>

            <div className="space-y-3">
              <a
                href="mailto:noorsadiya60@gmail.com"
                className="block w-full text-center py-3 bg-[#00d4ff] text-[#060912] font-bold font-mono text-sm rounded hover:bg-[#22e0ff] transition-all duration-200 shadow-lg shadow-[#00d4ff]/20"
              >
                Send Email
              </a>
              <button
                onClick={copyEmail}
                className="block w-full text-center py-3 border border-[rgba(0,212,255,0.3)] text-[#00d4ff] font-mono text-sm rounded hover:bg-[#00d4ff]/10 transition-all duration-200"
              >
                {copied ? '✓ Copied!' : 'Copy Email Address'}
              </button>
              <a
                href="https://www.linkedin.com/in/noorsadiya"
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full text-center py-3 border border-[rgba(139,148,158,0.2)] text-[#8b949e] font-mono text-sm rounded hover:border-[rgba(0,212,255,0.3)] hover:text-[#00d4ff] transition-all duration-200"
              >
                Connect on LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
