import { useState, useEffect } from 'react';
import { Terminal } from 'lucide-react';

export default function About() {
  const [displayText, setDisplayText] = useState('');
  const fullText = `> Initializing profile...
> Loading credentials...
> ACCESS GRANTED

I'm Suresh Elangovan, an aspiring Cybersecurity Analyst passionate about securing digital infrastructures and defending against cyber threats.

With hands-on experience in SOC operations, SIEM alert monitoring, and log analysis, I specialize in identifying vulnerabilities and implementing robust security measures.

My expertise spans threat detection, incident response, web application security, and full-stack development. I combine technical proficiency with analytical thinking to protect systems and data from evolving cyber threats.

Currently focused on penetration testing, vulnerability assessment, and security automation to stay ahead in the ever-changing cybersecurity landscape.

> Profile loaded successfully.
> System ready.`;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index <= fullText.length) {
        setDisplayText(fullText.slice(0, index));
        index++;
      } else {
        clearInterval(interval);
      }
    }, 20);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-4xl w-full relative">
        <div className="absolute -inset-1 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 animate-pulse"></div>

        <div className="relative bg-black border-2 border-green-500 rounded-lg overflow-hidden shadow-2xl shadow-green-500/50">
          <div className="bg-green-900/20 border-b-2 border-green-500 px-6 py-4 flex items-center gap-3">
            <Terminal className="w-6 h-6 text-green-500" />
            <span className="text-green-500 font-mono text-lg">root@suresh:~$</span>
            <div className="flex gap-2 ml-auto">
              <div className="w-3 h-3 rounded-full bg-red-500"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
            </div>
          </div>

          <div className="p-8 font-mono text-green-400 leading-relaxed">
            <pre className="whitespace-pre-wrap">
              {displayText}
              <span className="animate-pulse">█</span>
            </pre>
          </div>

          <div className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="scanline"></div>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-2">
          {[...Array(3)].map((_, i) => (
            <div
              key={i}
              className="w-16 h-1 bg-green-500/30"
              style={{
                animation: `pulse 2s ease-in-out infinite`,
                animationDelay: `${i * 0.3}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
    </div>
  );
}
