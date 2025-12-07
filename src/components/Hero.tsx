import { useState, useEffect } from 'react';
import { Download, Github } from 'lucide-react';

export default function Hero() {
  const [text, setText] = useState('');
  const fullText = 'SURESH ELANGOVAN';
  const [showTitle, setShowTitle] = useState(false);

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
        setShowTitle(true);
      }
    }, 100);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-black via-green-950/20 to-black opacity-50"></div>

      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-green-500 to-transparent animate-pulse"></div>

      <div className="relative z-10 text-center px-4">
        <div className="mb-8 relative">
          <div className="absolute -inset-4 bg-green-500/10 blur-3xl rounded-full"></div>
          <h1 className="text-6xl md:text-8xl font-bold text-green-500 tracking-wider glitch-text relative">
            {text}
            <span className="animate-pulse">|</span>
          </h1>
        </div>

        {showTitle && (
          <div className="animate-fadeIn">
            <div className="relative inline-block mb-12">
              <div className="absolute -inset-2 bg-gradient-to-r from-green-600 to-emerald-600 opacity-20 blur-lg"></div>
              <h2 className="text-2xl md:text-4xl text-green-400 font-mono tracking-wide cyber-text relative">
                &lt; ASPIRING CYBERSECURITY ANALYST /&gt;
              </h2>
            </div>

            <div className="flex flex-col sm:flex-row gap-6 justify-center items-center mt-8">
              <a
                href="https://drive.google.com/file/d/16usKkL5P03NVL9BAgy9bWMIrmkKM_y0b/view?usp=sharing"
                className="group relative px-8 py-4 bg-black border-2 border-green-500 text-green-500 font-mono text-lg overflow-hidden transition-all duration-300 hover:text-black"
              >
                <span className="absolute inset-0 bg-green-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
                <span className="relative flex items-center gap-2">
                  <Download className="w-5 h-5" />
                  DOWNLOAD RESUME
                </span>
                <div className="absolute inset-0 border-2 border-green-400 animate-pulse"></div>
              </a>

              <a
                href="https://github.com/SureshElangovan"
                target="_blank"
                rel="noopener noreferrer"
                className="group relative px-8 py-4 bg-green-500 border-2 border-green-400 text-black font-mono text-lg overflow-hidden transition-all duration-300 hover:bg-green-400"
              >
                <span className="relative flex items-center gap-2">
                  <Github className="w-5 h-5" />
                  VISIT MY GITHUB
                </span>
                <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
              </a>
            </div>

            <div className="mt-16 flex justify-center gap-4">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="w-2 h-2 bg-green-500 rounded-full animate-pulse"
                  style={{ animationDelay: `${i * 0.2}s` }}
                ></div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-green-500 to-transparent"></div>
    </div>
  );
}
