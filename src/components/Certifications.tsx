import { Award, CheckCircle } from 'lucide-react';

const certifications = [
  {
    title: 'Master in Cyber Security & Ethical Hacking',
    issuer: 'FITA Academy',
    date: '2024',
    skills: ['Penetration Testing', 'Network Security', 'Ethical Hacking', 'Vulnerability Assessment'],
  },
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google / Coursera',
    date: '2024',
    skills: ['Security Operations', 'Threat Detection', 'Incident Response', 'Risk Management'],
  },
];

export default function Certifications() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; CERTIFICATIONS /&gt;
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="group relative"
              style={{
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 via-emerald-600 to-green-600 rounded-lg blur opacity-30 group-hover:opacity-50 transition duration-300 animate-pulse"></div>

              <div className="relative bg-black border-2 border-green-500 rounded-lg p-8 h-full transition-all duration-500 group-hover:border-green-400 group-hover:shadow-2xl group-hover:shadow-green-500/60 group-hover:scale-105">
                <div className="absolute top-0 right-0 w-32 h-32 bg-green-500/10 rounded-full blur-3xl group-hover:bg-green-500/20 transition-all duration-500"></div>

                <div className="relative z-10">
                  <div className="flex items-start justify-between mb-4">
                    <div className="p-3 bg-green-500/10 border-2 border-green-500 rounded-lg group-hover:bg-green-500/20 transition-all duration-300">
                      <Award className="w-8 h-8 text-green-500" />
                    </div>
                    <span className="text-green-400/70 font-mono text-sm">{cert.date}</span>
                  </div>

                  <h3 className="text-xl font-bold text-green-400 mb-2 font-mono leading-tight">
                    {cert.title}
                  </h3>

                  <p className="text-green-500 font-semibold mb-6 flex items-center gap-2">
                    <CheckCircle className="w-4 h-4" />
                    {cert.issuer}
                  </p>

                  <div className="space-y-2">
                    {cert.skills.map((skill, i) => (
                      <div
                        key={i}
                        className="flex items-center gap-2 text-green-300 text-sm"
                        style={{
                          animation: `fadeIn 0.5s ease-out ${0.5 + i * 0.1}s both`,
                        }}
                      >
                        <div className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse"></div>
                        {skill}
                      </div>
                    ))}
                  </div>

                  <div className="mt-6 pt-6 border-t border-green-500/30">
                    <button className="w-full py-2 border-2 border-green-500 text-green-500 font-mono font-bold rounded hover:bg-green-500 hover:text-black transition-all duration-300 relative overflow-hidden group/btn">
                      <span className="relative z-10">VERIFY CREDENTIAL</span>
                      <div className="absolute inset-0 bg-green-500 transform -translate-y-full group-hover/btn:translate-y-0 transition-transform duration-300"></div>
                    </button>
                  </div>
                </div>

                <div className="absolute inset-0 border-2 border-green-400/0 rounded-lg group-hover:border-green-400/30 transition-all duration-500 animate-pulse"></div>

                <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-500 to-transparent opacity-50"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex gap-2">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="w-3 h-3 border border-green-500 rounded-full"
                style={{
                  animation: `ping 2s cubic-bezier(0, 0, 0.2, 1) infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              ></div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
