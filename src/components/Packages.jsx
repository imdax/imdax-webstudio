import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const packages = [
    {
        name: 'Essential',
        price: '$1,500',
        description: 'Foundational digital presence.',
        features: ['Custom Design', '5 Pages', 'SEO Basics', 'Mobile Responsive'],
        highlight: false
    },
    {
        name: 'Signature',
        price: '$3,500',
        description: 'Complete brand elevation.',
        features: ['Advanced Animations', 'CMS Integration', 'Social Strategy', 'Performance Optimization'],
        highlight: true
    },
    {
        name: 'Enterprise',
        price: 'Custom',
        description: 'Scalable corporate solutions.',
        features: ['Full-Stack Development', 'E-Commerce', 'Custom API', 'Dedicated Team'],
        highlight: false
    }
];

const Packages = () => {
    const containerRef = useRef(null);
    const titleRef = useRef(null);

    useEffect(() => {
        const el = containerRef.current;

        gsap.fromTo(titleRef.current,
            { opacity: 0, scale: 0.9 },
            {
                opacity: 1,
                scale: 1,
                duration: 1,
                scrollTrigger: {
                    trigger: titleRef.current,
                    start: "top 80%",
                }
            }
        );

        gsap.fromTo(el.children,
            { opacity: 0, y: 100, scale: 0.9 },
            {
                opacity: 1,
                y: 0,
                scale: 1,
                duration: 1,
                stagger: 0.2,
                ease: "power3.out",
                scrollTrigger: {
                    trigger: el,
                    start: "top 75%",
                }
            }
        );
    }, []);

    return (
        <section id="packages" className="h-screen w-full flex items-center justify-center bg-primary relative">
            <div className="container mx-auto px-6">
                <div ref={titleRef} className="text-center mb-16">
                    <h2 className="text-3xl md:text-5xl font-heading font-light text-white mb-4 tracking-tight">
                        Curated <span className="text-accent font-bold">Packages</span>
                    </h2>
                    <div className="w-24 h-[1px] bg-accent mx-auto opacity-50"></div>
                </div>

                <div ref={containerRef} className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {packages.map((pkg, index) => (
                        <div key={index} className={`relative p-10 border transition-all duration-500 group ${pkg.highlight ? 'border-accent bg-white/5' : 'border-white/10 bg-transparent hover:border-white/30 hover:bg-white/5'}`}>
                            {pkg.highlight && (
                                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2 bg-accent text-primary text-[10px] font-bold px-4 py-1 uppercase tracking-widest">
                                    Recommended
                                </div>
                            )}

                            <h3 className="text-xl font-light text-white mb-2 uppercase tracking-widest">{pkg.name}</h3>
                            <div className="text-4xl font-heading font-bold text-white mb-6">{pkg.price}</div>
                            <p className="text-secondary mb-8 text-sm font-light border-b border-white/10 pb-6">{pkg.description}</p>

                            <ul className="space-y-4 mb-10">
                                {pkg.features.map((feature, i) => (
                                    <li key={i} className="flex items-center gap-3 text-gray-300 text-sm font-light">
                                        <span className="w-1 h-1 bg-accent rounded-full"></span>
                                        <span>{feature}</span>
                                    </li>
                                ))}
                            </ul>

                            <button className={`w-full py-4 text-xs font-bold uppercase tracking-[0.2em] transition-all duration-300 ${pkg.highlight ? 'bg-accent text-primary hover:bg-white' : 'border border-white/20 text-white hover:bg-white hover:text-primary'}`}>
                                Select Plan
                            </button>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Packages;
