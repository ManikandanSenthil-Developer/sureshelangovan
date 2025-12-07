import { Mail, Phone, Linkedin, Github, Download } from 'lucide-react';

const contactInfo = [
  {
    icon: Mail,
    label: 'Email',
    value: 'sureshelangovan2006@gmail.com',
    link: 'mailto:sureshelangovan2006@gmail.com',
  },
  {
    icon: Phone,
    label: 'Phone',
    value: '+91 8015740604',
    link: 'tel:+91 8015740604',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    value: 'linkedin.com/in/suresh-elangovan',
    link: 'https://linkedin.com/in/suresh-elangovan',
  },
  {
    icon: Github,
    label: 'GitHub',
    value: 'github.com/suresh-elangovan',
    link: 'https://github.com/SureshElangovan',
  },
];

export default function Contact() {
  return (
    <div className="min-h-screen flex items-center justify-center py-20 px-4">
      <div className="max-w-6xl w-full">
        <h2 className="text-5xl md:text-6xl font-bold text-center mb-16 text-green-500 font-mono glitch-text">
          &lt; CONTACT /&gt;
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {contactInfo.map((item, index) => (
            <a
              key={index}
              href={item.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative"
              style={{
                animation: `fadeInUp 0.6s ease-out ${index * 0.1}s both`,
              }}
            >
              <div className="absolute -inset-0.5 bg-gradient-to-r from-green-600 to-emerald-600 rounded-lg blur opacity-25 group-hover:opacity-40 transition duration-300"></div>

              <div className="relative bg-black border-2 border-green-500 rounded-lg p-6 transition-all duration-300 group-hover:border-green-400 group-hover:shadow-lg group-hover:shadow-green-500/50">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-500/10 border-2 border-green-500 rounded-lg group-hover:bg-green-500/20 group-hover:scale-110 transition-all duration-300">
                    <item.icon className="w-6 h-6 text-green-500" />
                  </div>

                  <div className="flex-1">
                    <p className="text-green-400/70 text-sm font-mono mb-1">{item.label}</p>
                    <p className="text-green-400 font-mono font-bold">{item.value}</p>
                  </div>

                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                </div>

                <div className="absolute bottom-0 left-0 w-full h-0.5 bg-green-500 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
              </div>
            </a>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <a
            href="https://drive.google.com/file/d/16usKkL5P03NVL9BAgy9bWMIrmkKM_y0b/view?usp=sharing"
            className="group relative px-10 py-4 bg-black border-2 border-green-500 text-green-500 font-mono text-lg font-bold overflow-hidden transition-all duration-300 hover:text-black"
          >
            <span className="absolute inset-0 bg-green-500 transform -translate-x-full group-hover:translate-x-0 transition-transform duration-300"></span>
            <span className="relative flex items-center gap-3">
              <Download className="w-6 h-6" />
              DOWNLOAD RESUME
            </span>
            <div className="absolute inset-0 border-2 border-green-400 animate-pulse"></div>
          </a>

          <a
            href="https://github.com/SureshElangovan"
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-10 py-4 bg-green-500 border-2 border-green-400 text-black font-mono text-lg font-bold overflow-hidden transition-all duration-300 hover:bg-green-400"
          >
            <span className="relative flex items-center gap-3">
              <Github className="w-6 h-6" />
              VISIT MY GITHUB
            </span>
            <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-transparent via-white/30 to-transparent transform -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </a>
        </div>

        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 text-green-500 font-mono">
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
            <span>SYSTEM ONLINE</span>
            <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
          </div>
        </div>
      </div>
    </div>
  );
}
