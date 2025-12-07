import { useState, useEffect } from 'react';
import MatrixBackground from './components/MatrixBackground';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Education from './components/Education';
import Skills from './components/Skills';
import Certifications from './components/Certifications';
import Contact from './components/Contact';
import Feedback from './components/Feedback';

const sections = [
  Hero,
  About,
  Experience,
  Projects,
  Education,
  Skills,
  Certifications,
  Contact,
  Feedback,
];

function App() {
  const [currentSection, setCurrentSection] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const handleNavigate = (index: number) => {
    if (index === currentSection || isTransitioning) return;

    setIsTransitioning(true);
    setTimeout(() => {
      setCurrentSection(index);
      setIsTransitioning(false);
    }, 400);
  };

  useEffect(() => {
    const handleWheel = (e: WheelEvent) => {
      if (isTransitioning) return;

      if (e.deltaY > 0 && currentSection < sections.length - 1) {
        handleNavigate(currentSection + 1);
      } else if (e.deltaY < 0 && currentSection > 0) {
        handleNavigate(currentSection - 1);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (isTransitioning) return;

      if ((e.key === 'ArrowDown' || e.key === 'PageDown') && currentSection < sections.length - 1) {
        handleNavigate(currentSection + 1);
      } else if ((e.key === 'ArrowUp' || e.key === 'PageUp') && currentSection > 0) {
        handleNavigate(currentSection - 1);
      }
    };

    window.addEventListener('wheel', handleWheel, { passive: true });
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [currentSection, isTransitioning]);

  const CurrentSectionComponent = sections[currentSection];

  return (
    <div className="relative min-h-screen bg-black overflow-hidden">
      <MatrixBackground />
      <Navigation currentSection={currentSection} onNavigate={handleNavigate} />

      <div className="relative z-10 pt-16">
        <div
          className={`transition-all duration-500 ${
            isTransitioning ? 'opacity-0 scale-95 blur-sm' : 'opacity-100 scale-100 blur-0'
          }`}
        >
          <CurrentSectionComponent />
        </div>
      </div>

      <div className="fixed bottom-8 right-8 z-50 flex flex-col gap-2">
        {sections.map((_, index) => (
          <button
            key={index}
            onClick={() => handleNavigate(index)}
            className={`w-3 h-3 rounded-full border-2 border-green-500 transition-all duration-300 ${
              currentSection === index ? 'bg-green-500 scale-125' : 'bg-transparent hover:bg-green-500/50'
            }`}
            aria-label={`Go to section ${index + 1}`}
          />
        ))}
      </div>

      <div className="fixed bottom-8 left-8 z-50 flex items-center gap-2 text-green-500 font-mono text-sm">
        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
        <span>SECTION {currentSection + 1}/{sections.length}</span>
      </div>
    </div>
  );
}

export default App;
