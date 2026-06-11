'use client'

const highlights = [
  { icon: '☁️', title: 'Cloud Platforms', desc: 'Deep expertise in AWS & Azure architecture, cost optimization, and cloud-native services.' },
  { icon: '⚙️', title: 'Infrastructure as Code', desc: 'Terraform & Ansible for consistent, automated, reproducible infrastructure at scale.' },
  { icon: '🚀', title: 'CI/CD Pipelines', desc: 'End-to-end delivery automation with Jenkins, GitHub Actions, and Azure DevOps.' },
  { icon: '🐳', title: 'Containers & Orchestration', desc: 'Docker + Kubernetes (EKS) for scalable, resilient microservices deployments.' },
]

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        {/* Section header */}
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#00d4ff] text-sm">01.</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#e6edf3]">About Me</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.3)] to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-start">
          {/* Text */}
          <div>
            {/* Terminal window */}
            <div className="bg-[#0d1117] border border-[rgba(0,212,255,0.15)] rounded-lg overflow-hidden mb-8">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-[rgba(0,212,255,0.1)] bg-[#0a0f1a]">
                <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
                <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
                <span className="w-3 h-3 rounded-full bg-[#28c840]" />
                <span className="ml-2 font-mono text-xs text-[#8b949e]">profile.sh</span>
              </div>
              <div className="p-5 font-mono text-sm leading-relaxed">
                <p>
                  <span className="text-[#4f8ef7]">const</span>{' '}
                  <span className="text-[#00d4ff]">engineer</span>{' '}
                  <span className="text-[#8b949e]">=</span>{' '}
                  <span className="text-[#8b949e]">{'{'}</span>
                </p>
                <p className="ml-4">
                  <span className="text-[#00ff88]">name</span>
                  <span className="text-[#8b949e]">: </span>
                  <span className="text-[#e6edf3]">&ldquo;Noor Sadiya&rdquo;</span><span className="text-[#8b949e]">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-[#00ff88]">role</span>
                  <span className="text-[#8b949e]">: </span>
                  <span className="text-[#e6edf3]">&ldquo;DevOps Lead&rdquo;</span><span className="text-[#8b949e]">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-[#00ff88]">experience</span>
                  <span className="text-[#8b949e]">: </span>
                  <span className="text-[#febc2e]">8</span><span className="text-[#8b949e]">, </span>
                  <span className="text-[#8b949e]">// years</span>
                </p>
                <p className="ml-4">
                  <span className="text-[#00ff88]">location</span>
                  <span className="text-[#8b949e]">: </span>
                  <span className="text-[#e6edf3]">&ldquo;Bengaluru, IN&rdquo;</span><span className="text-[#8b949e]">,</span>
                </p>
                <p className="ml-4">
                  <span className="text-[#00ff88]">passion</span>
                  <span className="text-[#8b949e]">: </span>
                  <span className="text-[#e6edf3]">&ldquo;Automating everything&rdquo;</span>
                </p>
                <p>
                  <span className="text-[#8b949e]">{'}'}</span>
                </p>
              </div>
            </div>

            <p className="text-[#8b949e] leading-relaxed mb-4">
              I&apos;m a DevOps/Cloud Engineer with over{' '}
              <span className="text-[#e6edf3] font-semibold">8 years of expertise</span> driving
              cloud infrastructure, CI/CD automation, and security across large-scale environments at
              companies like <span className="text-[#00d4ff]">Philips Innovation Campus</span> and{' '}
              <span className="text-[#00d4ff]">BlueVoir</span>.
            </p>
            <p className="text-[#8b949e] leading-relaxed mb-4">
              I specialize in designing resilient, cost-optimized solutions using{' '}
              <span className="text-[#e6edf3]">Terraform, Kubernetes, and AWS</span>, with a track
              record of cutting deployment times by 40%, reducing provisioning by 50%, and
              maintaining 99.9% uptime SLAs.
            </p>
            <p className="text-[#8b949e] leading-relaxed">
              Beyond engineering, I&apos;m passionate about{' '}
              <span className="text-[#e6edf3]">mentorship</span>, knowledge sharing, and building
              teams that ship with confidence.
            </p>
          </div>

          {/* Highlight cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg p-5 card-hover"
              >
                <div className="text-2xl mb-3">{h.icon}</div>
                <h3 className="text-[#e6edf3] font-semibold text-sm mb-2">{h.title}</h3>
                <p className="text-[#8b949e] text-xs leading-relaxed">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
