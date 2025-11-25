import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaArrowRight } from 'react-icons/fa';

gsap.registerPlugin(ScrollTrigger);

const projects = [
    {
        title: 'FinTech Dashboard',
        category: 'Web Application',
        image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'Luxury Real Estate',
        category: 'Website Design',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80'
    },
    {
        title: 'E-Commerce API',
        category: 'Backend System',
        image: 'https://images.unsplash.com/photo-1556742049-0cfed4f7a07d?auto=format&fit=crop&w=800&q=80'
    }
];

const Projects = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;

        gsap.fromTo(titleRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%"
                }
            }
        );

        gsap.fromTo(el.children,
            { opacity: 0, y: 100 },
            {
                opacity: 1,
                y: 0,
                duration: 1.2,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 70%",
                }
            }
        );
    }, []);

    return (
        <section id="projects" className="h-screen w-full flex items-center justify-center bg-primary relative">
            <div className="container mx-auto px-6">
                <h2 ref={titleRef} className="text-4xl md:text-6xl font-heading font-light text-white mb-16 text-center tracking-tight">
                    Selected <span className="font-bold">Works</span>
                </h2>

                <div ref={containerRef} className="grid md:grid-cols-3 gap-8">
                    {projects.map((project, index) => (
                        <div key={index} className="group cursor-pointer">
                            <div className="relative overflow-hidden aspect-[4/3] mb-6">
                                <div className="absolute inset-0 bg-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-10 mix-blend-overlay"></div>
                                <img
                                    src={project.image}
                                    alt={project.title}
                                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
                                />
                            </div>

                            <div className="flex justify-between items-end border-b border-white/10 pb-4 group-hover:border-accent transition-colors duration-500">
                                <div>
                                    <p className="text-[10px] text-accent uppercase tracking-widest mb-2">{project.category}</p>
                                    <h3 className="text-2xl font-bold text-white group-hover:text-accent transition-colors duration-300">{project.title}</h3>
                                </div>
                                <div className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-accent group-hover:border-accent transition-all duration-300">
                                    <FaArrowRight className="text-white text-xs transform -rotate-45 group-hover:rotate-0 transition-transform duration-300" />
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
