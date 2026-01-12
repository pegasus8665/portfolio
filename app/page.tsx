import ScrollyCanvas from './components/ScrollyCanvas';
import Overlay from './components/Overlay';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Mayukh Mitra | Machine Learning & Software Engineer',
  description: 'Portfolio of Mayukh Mitra - Building intelligent systems at the intersection of ML, backend, and web.',
};

export default function Home() {
  return (
    <main className="bg-[#121212] min-h-screen">
      {/* 500vh container for the scroll sequence */}
      <div className="relative h-[500vh]">
        <div className="sticky top-0 h-screen overflow-hidden">
          <ScrollyCanvas />
          <Overlay />
        </div>
      </div>

      {/* Content Flow */}
      <div className="relative z-20 bg-[#121212]">
        <About />
        <Skills />
        <Projects />
      </div>

      <footer className="py-12 text-center text-white/20 text-sm bg-[#121212] relative z-20 border-t border-white/5">
        <p>&copy; {new Date().getFullYear()} Mayukh Mitra. All rights reserved.</p>
      </footer>
    </main>
  );
}
