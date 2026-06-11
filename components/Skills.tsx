'use client'
import { useEffect, useRef, useState } from 'react'

const skillCategories = [
  {
    label: 'Cloud Platforms',
    icon: '☁️',
    color: '#00d4ff',
    skills: [
      { name: 'AWS', level: 95 },
      { name: 'Azure', level: 80 },
    ],
  },
  {
    label: 'Containers & Orchestration',
    icon: '🐳',
    color: '#4f8ef7',
    skills: [
      { name: 'Docker', level: 95 },
      { name: 'Kubernetes (EKS)', level: 90 },
      { name: 'Helm', level: 80 },
    ],
  },
  {
    label: 'CI/CD',
    icon: '🔄',
    color: '#00ff88',
    skills: [
      { name: 'Jenkins', level: 95 },
      { name: 'GitHub Actions', level: 85 },
      { name: 'Azure DevOps', level: 80 },
      { name: 'Maven', level: 75 },
    ],
  },
  {
    label: 'Infrastructure as Code',
    icon: '🏗️',
    color: '#a78bfa',
    skills: [
      { name: 'Terraform', level: 92 },
      { name: 'Ansible', level: 85 },
    ],
  },
  {
    label: 'Monitoring & Logging',
    icon: '📊',
    color: '#fb923c',
    skills: [
      { name: 'Prometheus', level: 88 },
      { name: 'Grafana', level: 85 },
      { name: 'CloudWatch', level: 88 },
    ],
  },
  {
    label: 'Scripting & Languages',
    icon: '💻',
    color: '#f472b6',
    skills: [
      { name: 'Shell / Bash', level: 90 },
      { name: 'Python', level: 82 },
      { name: 'Linux', level: 92 },
    ],
  },
]

const techBadges = [
  'AWS', 'Azure', 'Docker', 'Kubernetes', 'Terraform', 'Ansible',
  'Jenkins', 'GitHub Actions', 'Azure DevOps', 'Prometheus', 'Grafana',
  'CloudWatch', 'Python', 'Shell', 'Linux', 'Git', 'SonarQube', 'Trivy',
  'Helm', 'EKS', 'EC2', 'S3', 'RDS', 'IAM', 'VPC', 'Route 53',
]

function SkillBar({ name, level, color, animate }: { name: string; level: number; color: string; animate: boolean }) {
  return (
    <div className="mb-3">
      <div className="flex justify-between items-center mb-1">
        <span className="font-mono text-xs text-[#e6edf3]">{name}</span>
        <span className="font-mono text-xs" style={{ color }}>{level}%</span>
      </div>
      <div className="h-1.5 bg-[#1a2332] rounded-full overflow-hidden">
        <div
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{
            width: animate ? `${level}%` : '0%',
            background: `linear-gradient(90deg, ${color}99, ${color})`,
            boxShadow: `0 0 8px ${color}50`,
          }}
        />
      </div>
    </div>
  )
}

export default function Skills() {
  const ref = useRef<HTMLDivElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true) },
      { threshold: 0.2 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section id="skills" className="py-24 bg-[#0a0f1a]/50 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#00d4ff] text-sm">02.</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#e6edf3]">Technical Skills</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.3)] to-transparent" />
        </div>

        <div ref={ref} className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {skillCategories.map((cat) => (
            <div
              key={cat.label}
              className="bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg p-5 card-hover"
            >
              <div className="flex items-center gap-2 mb-4">
                <span className="text-xl">{cat.icon}</span>
                <h3 className="font-semibold text-sm" style={{ color: cat.color }}>
                  {cat.label}
                </h3>
              </div>
              {cat.skills.map((skill) => (
                <SkillBar
                  key={skill.name}
                  name={skill.name}
                  level={skill.level}
                  color={cat.color}
                  animate={visible}
                />
              ))}
            </div>
          ))}
        </div>

        {/* Tech badge cloud */}
        <div className="bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg p-6">
          <h3 className="font-mono text-xs text-[#8b949e] mb-4 uppercase tracking-widest">
            Full Tech Stack
          </h3>
          <div className="flex flex-wrap gap-2">
            {techBadges.map((badge) => (
              <span
                key={badge}
                className="font-mono text-xs px-3 py-1.5 bg-[#0a0f1a] border border-[rgba(0,212,255,0.15)] text-[#8b949e] rounded-full hover:border-[rgba(0,212,255,0.4)] hover:text-[#00d4ff] transition-all duration-200 cursor-default"
              >
                {badge}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
