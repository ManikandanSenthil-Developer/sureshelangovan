import { Shield, Code } from 'lucide-react';

const experiences = [
  {
    title: 'SOC Analyst Intern',
    company: 'Brigade Solutions',
    period: 'Apr 2025 – Jul 2025',
    icon: Shield,
    responsibilities: [
      'SIEM alert monitoring',
      'Log analysis',
      'Excel-based tracking',
      'Incident documentation',
    ],
  },
  {
    title: 'Full Stack Web Development Intern',
    company: 'Unified Mentor',
    period: 'Oct 2025 – Nov 2025',
    icon: Code,
    responsibilities: [
      'UI development (HTML, CSS, JS)',
      'Firebase authentication/database',
      'Deployment & testing',
    ],
  },
];

export default function Experience() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; EXPERIENCE /&gt;
        </h2>

        <div className="relative">
          <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-green-500 via-emerald-500 to-green-500 opacity-50"></div>

          {experiences.map((exp, index) => (
            <div
              key={index}
              className="relative mb-16 group"
              style={{
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className={`flex items-center gap-8 ${index % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}>
                <div className={`flex-1 ${index % 2 === 0 ? 'text-right' : 'text-left'}`}>
                  <div className="relative inline-block">
                    <div className="absolute -inset-2 bg-green-500/20 blur-xl rounded-lg group-hover:bg-green-500/30 transition-all duration-300"></div>
                    <div className="relative bg-black border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/30 group-hover:shadow-green-500/50 transition-all duration-300">
                      <div className="flex items-center gap-3 mb-3">
                        <exp.icon className="w-6 h-6 text-green-500" />
                        <h3 className="text-xl font-bold text-green-400 font-mono">{exp.title}</h3>
                      </div>
                      <p className="text-green-500 font-semibold mb-2">{exp.company}</p>
                      <p className="text-green-400/70 text-sm font-mono mb-4">{exp.period}</p>
                      <ul className="space-y-2">
                        {exp.responsibilities.map((resp, i) => (
                          <li key={i} className="text-green-300 text-sm flex items-center gap-2">
                            <span className="text-green-500">▸</span>
                            {resp}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="relative z-10">
                  <div className="w-6 h-6 bg-green-500 rounded-full border-4 border-black shadow-lg shadow-green-500/50 group-hover:scale-125 group-hover:shadow-green-500 transition-all duration-300"></div>
                  <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-12 h-12 bg-green-500/20 rounded-full animate-ping"></div>
                </div>

                <div className="flex-1"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
