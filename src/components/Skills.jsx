import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { FaReact, FaNodeJs, FaGitAlt, FaDocker, FaAws, FaSass, FaFigma, FaServer, FaCogs, FaLayerGroup } from 'react-icons/fa';
import { SiNextdotjs, SiTypescript, SiTailwindcss, SiWebgl, SiGraphql, SiGreensock } from 'react-icons/si';

gsap.registerPlugin(ScrollTrigger);

const skills = [
    {
        category: "Core",
        items: [
            { name: "React", icon: <FaReact /> },
            { name: "Next.js", icon: <SiNextdotjs /> },
            { name: "TypeScript", icon: <SiTypescript /> },
            { name: "Node.js", icon: <FaNodeJs /> }
        ]
    },
    {
        category: "Style",
        items: [
            { name: "Tailwind CSS", icon: <SiTailwindcss /> },
            { name: "GSAP", icon: <SiGreensock /> },
            { name: "SASS", icon: <FaSass /> },
            { name: "WebGL", icon: <SiWebgl /> }
        ]
    },
    {
        category: "Tools",
        items: [
            { name: "Git", icon: <FaGitAlt /> },
            { name: "Docker", icon: <FaDocker /> },
            { name: "Figma", icon: <FaFigma /> },
            { name: "AWS", icon: <FaAws /> }
        ]
    },
    {
        category: "Architecture",
        items: [
            { name: "REST API", icon: <FaServer /> },
            { name: "GraphQL", icon: <SiGraphql /> },
            { name: "Microservices", icon: <FaCogs /> },
            { name: "Headless CMS", icon: <FaLayerGroup /> }
        ]
    }
];

const Skills = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;

        // Title Reveal
        gsap.fromTo(titleRef.current,
            { y: 50, opacity: 0 },
            {
                y: 0,
                opacity: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%",
                    toggleActions: "play none none reverse"
                }
            }
        );

        // Skills Grid Stagger
        gsap.fromTo(el.children,
            { y: 100, opacity: 0, rotationX: -45 },
            {
                y: 0,
                opacity: 1,
                rotationX: 0,
                duration: 1.2,
                stagger: 0.15,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 75%",
                    toggleActions: "play none none reverse"
                }
            }
        );
    }, []);

    return (
        <section id="skills" className="h-screen w-full flex items-center justify-center bg-dark relative perspective-1000">
            <div className="container mx-auto px-6">
                <div ref={titleRef} className="flex flex-col md:flex-row justify-between items-end mb-16 border-b border-white/10 pb-8">
                    <h2 className="text-4xl md:text-6xl font-heading font-light text-white">
                        Technical <br />
                        <span className="font-bold text-accent">Expertise</span>
                    </h2>
                    <p className="text-secondary max-w-md text-right mt-4 md:mt-0 font-light tracking-wide">
                        Precision engineering for the modern web.
                    </p>
                </div>

                <div ref={containerRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 transform-style-3d">
                    {skills.map((group, index) => (
                        <div key={index} className="p-8 border border-white/5 bg-white/5 backdrop-blur-sm hover:border-accent/50 transition-all duration-500 group hover:-translate-y-2">
                            <h3 className="text-xl font-bold text-white mb-6 uppercase tracking-widest group-hover:text-accent transition-colors">{group.category}</h3>
                            <ul className="space-y-4">
                                {group.items.map((item, i) => (
                                    <li key={i} className="text-secondary group-hover:text-white transition-colors cursor-default font-light flex items-center gap-3">
                                        <span className="text-xl text-accent opacity-70 group-hover:opacity-100 transition-opacity">{item.icon}</span>
                                        {item.name}
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Skills;
