import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const About = () => {
    const containerRef = useRef(null);
    const imageRef = useRef(null);
    const textRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;

        // Image Reveal
        gsap.fromTo(imageRef.current,
            { scale: 1.5, opacity: 0, filter: "blur(10px)" },
            {
                scale: 1,
                opacity: 1,
                filter: "blur(0px)",
                duration: 1.5,
                ease: "power2.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 60%"
                }
            }
        );

        // Text Stagger
        gsap.fromTo(textRef.current.children,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                stagger: 0.2,
                delay: 0.5,
                scrollTrigger: {
                    trigger: el,
                    start: "top 60%"
                }
            }
        );
    }, []);

    return (
        <section id="about" className="h-screen w-full flex items-center justify-center bg-primary relative overflow-hidden">
            <div ref={containerRef} className="container mx-auto px-6 flex flex-col md:flex-row items-center gap-16 z-10">
                <div className="md:w-1/2 relative">
                    <div className="aspect-[4/5] w-full max-w-md mx-auto overflow-hidden relative">
                        <div ref={imageRef} className="absolute inset-0 bg-gray-800">
                            <img src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80" alt="Studio" className="w-full h-full object-cover opacity-80 grayscale hover:grayscale-0 transition-all duration-700" />
                        </div>
                        <div className="absolute inset-0 border border-white/10 m-4 pointer-events-none"></div>
                    </div>
                </div>

                <div ref={textRef} className="md:w-1/2">
                    <h4 className="text-accent uppercase tracking-widest text-xs mb-6 font-bold">The Studio</h4>
                    <h2 className="text-4xl md:text-6xl font-heading font-light text-white mb-8 leading-tight">
                        We Build <br />
                        <span className="font-bold">Digital Legacies.</span>
                    </h2>
                    <p className="text-secondary text-lg leading-relaxed mb-8 font-light max-w-lg">
                        Imdax Webstudio is more than a development agency. We are architects of the digital realm, crafting bespoke experiences that stand the test of time. Our philosophy is rooted in minimalism, performance, and precision.
                    </p>

                    <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-8">
                        <div>
                            <div className="text-3xl font-heading font-bold text-white mb-1">50+</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Clients Worldwide</div>
                        </div>
                        <div>
                            <div className="text-3xl font-heading font-bold text-white mb-1">100%</div>
                            <div className="text-xs text-gray-500 uppercase tracking-widest">Success Rate</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
