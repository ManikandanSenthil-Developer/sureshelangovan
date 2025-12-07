import { useState } from 'react';
import { Search, Brain, Shield, Zap } from 'lucide-react';

const projects = [
  {
    title: 'Web Vulnerability Scanner',
    icon: Search,
    tech: 'Python',
    features: [
      'Detects SQLi, XSS, Insecure Headers',
      'OWASP Top 10 coverage',
      'Automated scan reports',
    ],
    color: 'from-green-500 to-emerald-600',
  },
  {
    title: 'AI Log Summarizer',
    icon: Brain,
    tech: 'AI/ML',
    features: [
      'Processes 10,000+ SOC logs',
      'AI-based clustering',
      'Quick incident triage',
    ],
    color: 'from-emerald-500 to-teal-600',
  },
];

export default function Projects() {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; PROJECTS /&gt;
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group relative perspective-1000"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              style={{
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>

              <div
                className={`relative bg-black border-2 border-green-500 rounded-lg p-8 transition-all duration-500 transform ${
                  hoveredIndex === index ? 'rotate-y-10 scale-105' : ''
                }`}
                style={{
                  transformStyle: 'preserve-3d',
                  boxShadow: hoveredIndex === index ? '0 0 30px rgba(34, 197, 94, 0.5)' : '0 0 15px rgba(34, 197, 94, 0.3)',
                }}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/5 rounded-full blur-3xl"></div>

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 bg-green-500/10 border border-green-500 rounded-lg">
                      <project.icon className="w-8 h-8 text-green-500" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-green-400 font-mono">{project.title}</h3>
                      <p className="text-green-500/70 text-sm font-mono">{project.tech}</p>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {project.features.map((feature, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <Zap className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                        <p className="text-green-300">{feature}</p>
                      </div>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    <button className="flex-1 px-4 py-2 bg-green-500 text-black font-mono font-bold rounded hover:bg-green-400 transition-colors duration-300 relative overflow-hidden group/btn">
                      <span className="relative z-10">VIEW CODE</span>
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover/btn:translate-x-full transition-transform duration-700"></div>
                    </button>
                    <button className="px-4 py-2 border-2 border-green-500 text-green-500 font-mono font-bold rounded hover:bg-green-500 hover:text-black transition-all duration-300">
                      <Shield className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
