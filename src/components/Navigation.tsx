import { Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentSection: number;
  onNavigate: (index: number) => void;
}

const sections = [
  'Home',
  'About',
  'Experience',
  'Projects',
  'Education',
  'Skills',
  'Certifications',
  'Contact',
  'Feedback',
];

export default function Navigation({ currentSection, onNavigate }: NavigationProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleNavigate = (index: number) => {
    onNavigate(index);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 bg-black/90 backdrop-blur-sm border-b border-green-500/30">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-green-500 font-mono font-bold text-xl">SURESH.SYS</span>
            </div>

            <button
              onClick={() => setIsOpen(!isOpen)}
              className="lg:hidden p-2 text-green-500 hover:bg-green-500/10 transition-colors"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            <div className="hidden lg:flex items-center gap-1">
              {sections.map((section, index) => (
                <button
                  key={section}
                  onClick={() => handleNavigate(index)}
                  className={`px-4 py-2 font-mono text-sm transition-all duration-300 relative ${
                    currentSection === index
                      ? 'text-green-500 font-bold'
                      : 'text-green-400/70 hover:text-green-400'
                  }`}
                >
                  {section}
                  {currentSection === index && (
                    <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-green-500"></div>
                  )}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {isOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="absolute inset-0 bg-black/95 backdrop-blur-sm" onClick={() => setIsOpen(false)}></div>
          <div className="relative bg-black border-r-2 border-green-500 w-64 h-full p-6">
            <div className="space-y-2">
              {sections.map((section, index) => (
                <button
                  key={section}
                  onClick={() => handleNavigate(index)}
                  className={`w-full text-left px-4 py-3 font-mono transition-all duration-300 ${
                    currentSection === index
                      ? 'text-green-500 bg-green-500/10 border-l-4 border-green-500 font-bold'
                      : 'text-green-400/70 hover:text-green-400 hover:bg-green-500/5'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
