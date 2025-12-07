import { useState, useEffect } from 'react';
import { Zap } from 'lucide-react';

const mainSkills = [
  { name: 'Python', level: 85, color: 'bg-green-500' },
  { name: 'SQL', level: 70, color: 'bg-emerald-500' },
];

const tools = [
  'Splunk',
  'Nmap',
  'Wireshark',
  'Burp Suite',
  'Metasploit',
  'OWASP ZAP',
  'Kali Linux',
  'John the Ripper',
];

export default function Skills() {
  const [animatedLevels, setAnimatedLevels] = useState<{ [key: string]: number }>({});

  useEffect(() => {
    const timer = setTimeout(() => {
      const levels: { [key: string]: number } = {};
      mainSkills.forEach((skill) => {
        levels[skill.name] = skill.level;
      });
      setAnimatedLevels(levels);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; SKILLS /&gt;
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-8 font-mono flex items-center gap-2">
              <Zap className="w-6 h-6" />
              POWER LEVELS
            </h3>

            <div className="space-y-8">
              {mainSkills.map((skill, index) => (
                <div key={skill.name} className="group">
                  <div className="flex justify-between mb-2">
                    <span className="text-green-400 font-mono font-bold">{skill.name}</span>
                    <span className="text-green-500 font-mono">{skill.level}%</span>
                  </div>

                  <div className="relative h-8 bg-black border-2 border-green-500/30 rounded overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 ${skill.color} transition-all duration-1000 ease-out`}
                      style={{
                        width: `${animatedLevels[skill.name] || 0}%`,
                        animation: 'electric 1.5s ease-in-out infinite',
                      }}
                    >
                      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-shimmer"></div>
                    </div>

                    <div className="absolute inset-0 flex items-center px-4">
                      <div className="flex gap-1">
                        {[...Array(10)].map((_, i) => (
                          <div
                            key={i}
                            className={`w-1 h-4 ${
                              i < (animatedLevels[skill.name] || 0) / 10 ? 'bg-black' : 'bg-transparent'
                            }`}
                          ></div>
                        ))}
                      </div>
                    </div>

                    <div
                      className="absolute top-0 right-0 w-1 h-full bg-green-300 animate-pulse"
                      style={{
                        left: `${animatedLevels[skill.name] || 0}%`,
                        boxShadow: '0 0 10px rgba(34, 197, 94, 0.8)',
                      }}
                    ></div>
                  </div>

                  <div className="mt-2 h-1 bg-gradient-to-r from-green-500 to-transparent rounded-full opacity-50"></div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold text-green-400 mb-8 font-mono flex items-center gap-2">
              <Zap className="w-6 h-6" />
              CYBER ARSENAL
            </h3>

            <div className="grid grid-cols-2 gap-4">
              {tools.map((tool, index) => (
                <div
                  key={tool}
                  className="group relative"
                  style={{
                    animation: `fadeInUp 0.5s ease-out ${index * 0.1}s both`,
                  }}
                >
                  <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>

                  <div className="relative bg-black border-2 border-green-500 rounded-lg px-4 py-3 text-center font-mono text-green-400 font-bold transition-all duration-300 group-hover:border-green-400 group-hover:text-green-300 group-hover:shadow-lg group-hover:shadow-green-500/50">
                    {tool}
                    <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-16 flex justify-center gap-3">
          {[...Array(6)].map((_, i) => (
            <div
              key={i}
              className="w-2 h-8 bg-green-500/30 border border-green-500"
              style={{
                animation: `pulse 1.5s ease-in-out infinite`,
                animationDelay: `${i * 0.15}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
