import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Packages from './components/Packages';
import Contact from './components/Contact';
import Footer from './components/Footer';

gsap.registerPlugin(ScrollTrigger);

function App() {
  useEffect(() => {
    // Configure ScrollTrigger to use the snap-container
    ScrollTrigger.defaults({
      scroller: ".snap-container"
    });

    // Refresh ScrollTrigger when the component mounts/updates
    ScrollTrigger.refresh();
  }, []);

  return (
    <div className="bg-primary h-screen w-full text-white selection:bg-accent selection:text-primary">
      <Navbar />
      <main className="snap-container h-screen w-full overflow-y-scroll snap-y snap-mandatory scroll-smooth">
        <div className="snap-section h-screen w-full snap-start relative"><Hero /></div>
        <div className="snap-section h-screen w-full snap-start relative"><About /></div>
        <div className="snap-section h-screen w-full snap-start relative"><Skills /></div>
        <div className="snap-section h-screen w-full snap-start relative"><Projects /></div>
        <div className="snap-section h-screen w-full snap-start relative"><Packages /></div>
        <div className="snap-section h-screen w-full snap-start relative"><Contact /></div>
      </main>
    </div>
  );
}

export default App;
