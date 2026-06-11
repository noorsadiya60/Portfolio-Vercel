'use client'

const education = [
  {
    degree: 'Master of Engineering',
    field: 'Computer Networking (M.E.)',
    institution: 'University Visvesvaraya College of Engineering',
    location: 'Bengaluru, Karnataka',
    year: '2017',
    color: '#00d4ff',
    icon: '🎓',
  },
  {
    degree: 'Bachelor of Engineering',
    field: 'Computer Science (B.E.)',
    institution: 'Govt. SKSJTI',
    location: 'Bengaluru, Karnataka',
    year: '2015',
    color: '#4f8ef7',
    icon: '📚',
  },
]

export default function Education() {
  return (
    <section id="education" className="py-24 bg-[#0a0f1a]/50 relative">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex items-center gap-4 mb-16">
          <span className="font-mono text-[#00d4ff] text-sm">04.</span>
          <h2 className="text-3xl md:text-4xl font-black text-[#e6edf3]">Education</h2>
          <div className="flex-1 h-px bg-gradient-to-r from-[rgba(0,212,255,0.3)] to-transparent" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {education.map((edu) => (
            <div
              key={edu.degree}
              className="bg-[#0d1117] border border-[rgba(0,212,255,0.1)] rounded-lg p-6 card-hover relative overflow-hidden"
            >
              {/* Decorative corner */}
              <div
                className="absolute top-0 right-0 w-24 h-24 opacity-5 rounded-bl-full"
                style={{ background: edu.color }}
              />

              <div className="text-3xl mb-4">{edu.icon}</div>

              <span
                className="font-mono text-xs px-2 py-0.5 rounded border mb-3 inline-block"
                style={{ color: edu.color, borderColor: `${edu.color}40`, background: `${edu.color}10` }}
              >
                {edu.year}
              </span>

              <h3 className="text-[#e6edf3] font-bold text-lg mb-1">{edu.degree}</h3>
              <p className="font-mono text-sm mb-3" style={{ color: edu.color }}>
                {edu.field}
              </p>
              <p className="text-[#8b949e] text-sm mb-1">{edu.institution}</p>
              <p className="text-[#8b949e] text-xs font-mono">{edu.location}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
