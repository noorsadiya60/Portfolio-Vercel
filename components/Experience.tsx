'use client'

const experiences = [
  {
    title: 'DevOps Lead',
    subtitle: 'DevOps/Cloud Engineer',
    company: 'BlueVoir',
    location: 'Hyderabad',
    period: 'Feb 2023 – Jan 2025',
    color: '#00d4ff',
    badges: ['Docker', 'Kubernetes', 'Jenkins', 'Terraform', 'Ansible', 'AWS', 'SonarQube', 'Git'],
    achievements: [
      { metric: '30%', text: 'reduction in deployment failures via Docker/Kubernetes environments (dev, staging, production)' },
      { metric: '40%', text: 'faster deployments through Jenkins CI/CD pipelines with SonarQube vulnerability scanning' },
      { metric: '50%', text: 'faster provisioning using Terraform IaC for cloud infrastructure management' },
      { metric: '20%', text: 'cost optimization via AWS cost audits across VPC, EC2, ALB, EKS, S3, RDS, Route 53' },
      { metric: '25%', text: 'fewer manual errors using Ansible playbooks for configuration management' },
    ],
    extra: 'Provided technical leadership and mentorship to a team of 5 engineers, contributing to hiring and onboarding efforts.',
  },
  {
    title: 'DevOps Engineer II',
    subtitle: 'DevOps/Cloud Engineer',
    company: 'Philips Innovation Campus',
    location: 'Bengaluru',
    period: 'Mar 2020 – Jan 2023',
    color: '#4f8ef7',
    badges: ['Jenkins', 'SonarQube', 'Trivy', 'Terraform', 'Docker', 'Kubernetes (EKS)', 'Helm', 'Prometheus', 'Grafana'],
    achievements: [
      { metric: '35%', text: 'fewer deployment errors via Jenkins pipelines with SonarQube + Trivy scanning' },
      { metric: '40%', text: 'faster provisioning for AWS infrastructure (EC2, S3, RDS, IAM) with S3/DynamoDB-backed Terraform state' },
      { metric: '30%', text: 'increase in system scalability deploying Java microservices via Docker, EKS, and Helm' },
      { metric: '20%', text: 'uptime improvement using Prometheus + Grafana + CloudWatch monitoring and alerting' },
      { metric: '30%', text: 'reduction in manual effort by automating tasks in Python with AWS Secrets Manager integration' },
    ],
    extra: 'Collaborated with developers, testers, and SREs to ensure zero-downtime deployments in production.',
  },
  {
    title: 'DevOps Engineer I',
    subtitle: 'DevOps/Cloud Engineer',
    company: 'Philips Innovation Campus',
    location: 'Bengaluru',
    period: 'Jul 2017 – Feb 2020',
    color: '#00ff88',
    badges: ['JUnit', 'SonarQube', 'Kubernetes', 'GitHub'],
    achievements: [
      { metric: '30%', text: 'fewer code defects by integrating JUnit and SonarQube into CI workflows' },
      { metric: '20%', text: 'system reliability improvement via Kubernetes pod management and autoscaling' },
      { metric: '15%', text: 'fewer release errors through GitHub branch protection and PR review workflows' },
    ],
    extra: 'Supported on-call rotations to maintain 99.9% uptime SLAs.',
  },
  {
    title: 'DevOps Engineer Trainee',
    subtitle: 'DevOps/Cloud Engineer',
    company: 'Philips Innovation Campus',
    location: 'Bengaluru',
    period: 'Jun 2016 – Jun 2017',
    color: '#a78bfa',
    badges: ['Bash', 'Linux', 'Git', 'Jira'],
    achievements: [
      { metric: '', text: 'Completed training in Agile, CI/CD, and cloud fundamentals' },
      { metric: '', text: 'Practiced Bash scripting on Linux servers and contributed to Git workflows' },
      { metric: '', text: 'Maintained project tracking using Jira and TFS for smooth collaboration' },
    ],
    extra: '',
  },
]

export default function Experience() {
  return (
    <section id="experience" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#00d4ff] text-sm">03.</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#e6edf3]">Experience</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.3)] to-transparent" />
        </div>

        <div className="relative">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-[#00d4ff] via-[#4f8ef7] to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, i) => (
              <div key={i} className="relative pl-14 md:pl-20">
                {/* Timeline dot */}
                <div
                  className="absolute left-0 top-0 w-9 h-9 md:w-12 md:h-12 rounded-full border-2 flex items-center justify-center text-xs font-bold font-mono"
                  style={{
                    borderColor: exp.color,
                    background: `${exp.color}15`,
                    color: exp.color,
                    boxShadow: `0 0 16px ${exp.color}30`,
                  }}
                >
                  {String(experiences.length - i).padStart(2, '0')}
                </div>

                {/* Card */}
                <div className="bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg p-6 card-hover">
                  {/* Header */}
                  <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-[#e6edf3]">{exp.title}</h3>
                      <p className="font-mono text-xs text-[#8b949e] mt-0.5">{exp.subtitle}</p>
                    </div>
                    <span
                      className="font-mono text-xs px-3 py-1 rounded-full border"
                      style={{ color: exp.color, borderColor: `${exp.color}40`, background: `${exp.color}10` }}
                    >
                      {exp.period}
                    </span>
                  </div>

                  {/* Company */}
                  <div className="flex items-center gap-2 mb-5">
                    <span className="font-semibold text-sm" style={{ color: exp.color }}>
                      {exp.company}
                    </span>
                    <span className="text-[#8b949e] text-xs">•</span>
                    <span className="text-[#8b949e] text-xs font-mono">{exp.location}</span>
                  </div>

                  {/* Achievements */}
                  <ul className="space-y-2 mb-5">
                    {exp.achievements.map((a, j) => (
                      <li key={j} className="flex items-start gap-3 text-sm text-[#8b949e]">
                        <span
                          className="shrink-0 font-mono font-bold text-xs mt-0.5 min-w-[2.5rem]"
                          style={{ color: exp.color }}
                        >
                          {a.metric || '→'}
                        </span>
                        <span className="leading-relaxed">{a.text}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.extra && (
                    <p className="text-xs text-[#8b949e] italic border-l-2 pl-3 mb-5" style={{ borderColor: exp.color }}>
                      {exp.extra}
                    </p>
                  )}

                  {/* Tech badges */}
                  <div className="flex flex-wrap gap-2">
                    {exp.badges.map((badge) => (
                      <span
                        key={badge}
                        className="font-mono text-xs px-2 py-0.5 rounded bg-[#0a0f1a] text-[#8b949e] border border-[rgba(0,212,255,0.08)]"
                      >
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
