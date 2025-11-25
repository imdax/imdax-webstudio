import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const Hero = () => {
    const heroRef = useRef(null);
    const contentRef = useRef(null); // Wrapper for scroll parallax
    const textRef = useRef(null); // Target for entrance animation
    const subTextRef = useRef(null);
    const bgRef = useRef(null);
    const starsRef = useRef(null);

    useEffect(() => {
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        // Initial Reveal
        tl.fromTo(subTextRef.current,
            { y: 20, opacity: 0, letterSpacing: "0.5em" },
            { y: 0, opacity: 1, letterSpacing: "0.3em", duration: 1.5, delay: 0.5 }
        )
            .fromTo(textRef.current,
                { y: 100, opacity: 0, scale: 0.9 },
                { y: 0, opacity: 1, scale: 1, duration: 1.5, ease: "power4.out" },
                "-=1"
            );

        // Parallax on Scroll (Applied to wrapper to avoid conflict)
        gsap.to(bgRef.current, {
            yPercent: 30,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(contentRef.current, {
            yPercent: -50,
            opacity: 0,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

        gsap.to(starsRef.current, {
            yPercent: 10,
            scale: 1.1,
            ease: "none",
            scrollTrigger: {
                trigger: heroRef.current,
                start: "top top",
                end: "bottom top",
                scrub: true
            }
        });

    }, []);

    return (
        <section id="hero" ref={heroRef} className="h-screen w-full flex flex-col justify-center items-center relative bg-primary overflow-hidden perspective-1000">
            {/* Background Layers */}
            <div ref={bgRef} className="absolute inset-0 bg-gradient-radial from-highlight/20 to-primary opacity-60 z-0"></div>
            <div ref={starsRef} className="absolute inset-0 z-0 opacity-40" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '50px 50px' }}></div>
            <div className="absolute inset-0 opacity-20 bg-hero-mesh z-0 mix-blend-overlay"></div>

            {/* Content Wrapper for Parallax */}
            <div ref={contentRef} className="container mx-auto px-6 text-center z-10 relative transform-style-3d">
                <p ref={subTextRef} className="text-accent text-sm md:text-base uppercase tracking-[0.3em] mb-6 font-medium">
                    Architecting Digital Reality
                </p>

                {/* Title with Entrance Animation */}
                <div ref={textRef}>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-heading font-thin text-white mb-8 leading-none tracking-tighter">
                        IMDAX <br />
                        <span className="font-bold text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-400 drop-shadow-lg">WEBSTUDIO</span>
                    </h1>
                </div>

                <div className="h-[1px] w-24 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto mb-8 opacity-50"></div>
            </div>

            {/* Scroll Indicator */}
            <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2 opacity-50 animate-pulse">
                <span className="text-[10px] uppercase tracking-widest text-white">Scroll</span>
                <div className="w-[1px] h-12 bg-gradient-to-b from-white to-transparent"></div>
            </div>
        </section>
    );
};

export default Hero;
