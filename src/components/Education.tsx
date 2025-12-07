import { GraduationCap, Calendar } from 'lucide-react';

const education = [
  {
    degree: 'Bachelor of Computer Science and Engineering',
    institution: 'Anna University',
    year: '2021 - 2025',
    gpa: 'CGPA: 7.8',
  },
  {
    degree: 'Higher Secondary Certificate',
    institution: 'State Board',
    year: '2020 - 2021',
    gpa: 'Percentage: 75%',
  },
];

export default function Education() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; EDUCATION /&gt;
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {education.map((edu, index) => (
            <div
              key={index}
              className="group relative"
              style={{
                animation: `fadeInUp 0.8s ease-out ${index * 0.2}s both`,
              }}
            >
              <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300 animate-pulse"></div>

              <div className="relative bg-black border-2 border-green-500 rounded-lg p-8 h-full transition-all duration-300 group-hover:border-green-400 group-hover:shadow-2xl group-hover:shadow-green-500/50">
                <div className="flex items-center gap-4 mb-6">
                  <div className="p-4 bg-green-500/10 border-2 border-green-500 rounded-full group-hover:bg-green-500/20 transition-all duration-300">
                    <GraduationCap className="w-8 h-8 text-green-500" />
                  </div>
                </div>

                <h3 className="text-xl font-bold text-green-400 mb-3 font-mono leading-tight">
                  {edu.degree}
                </h3>

                <div className="space-y-3">
                  <p className="text-green-500 flex items-center gap-2">
                    <span className="w-2 h-2 bg-green-500 rounded-full"></span>
                    {edu.institution}
                  </p>

                  <div className="flex items-center gap-2 text-green-400/70 font-mono text-sm">
                    <Calendar className="w-4 h-4" />
                    <span>{edu.year}</span>
                  </div>

                  <div className="pt-4 mt-4 border-t border-green-500/30">
                    <p className="text-green-300 font-mono font-bold">{edu.gpa}</p>
                  </div>
                </div>

                <div className="absolute top-4 right-4 w-16 h-16 bg-green-500/5 rounded-full blur-2xl"></div>

                <div className="absolute bottom-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 flex justify-center gap-4">
          {[...Array(4)].map((_, i) => (
            <div
              key={i}
              className="w-3 h-3 border-2 border-green-500 rotate-45"
              style={{
                animation: `pulse 2s ease-in-out infinite`,
                animationDelay: `${i * 0.2}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
