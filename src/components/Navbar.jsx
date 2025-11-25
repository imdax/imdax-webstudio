import React, { useState, useEffect } from 'react';
import { Link } from 'react-scroll';
import { FaBars, FaTimes } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // For scroll snap, we might need to listen to the container scroll, 
            // but for now window scroll is fine if we use sticky or fixed correctly.
            // Since we are using full screen sections, navbar should probably be fixed.
            if (window.scrollY > 50) {
                setScrolled(true);
            } else {
                setScrolled(false);
            }
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { name: 'Home', to: 'hero' },
        { name: 'About', to: 'about' },
        { name: 'Services', to: 'packages' },
        { name: 'Work', to: 'projects' },
        { name: 'Contact', to: 'contact' },
    ];

    return (
        <nav className="fixed w-full z-50 top-0 left-0 mix-blend-difference text-white py-6">
            <div className="container mx-auto px-6 flex justify-between items-center">
                <div className="text-2xl font-heading font-light tracking-widest uppercase cursor-pointer">
                    Imdax <span className="font-bold text-accent">Webstudio</span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex space-x-12">
                    {navLinks.map((link) => (
                        <Link
                            key={link.name}
                            to={link.to}
                            smooth={true}
                            duration={700}
                            className="text-sm uppercase tracking-widest hover:text-accent cursor-pointer transition-colors"
                        >
                            {link.name}
                        </Link>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <div className="md:hidden text-2xl cursor-pointer" onClick={() => setIsOpen(!isOpen)}>
                    {isOpen ? <FaTimes /> : <FaBars />}
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="absolute top-0 left-0 w-full h-screen bg-primary flex flex-col items-center justify-center space-y-8 md:hidden z-40">
                        {navLinks.map((link) => (
                            <Link
                                key={link.name}
                                to={link.to}
                                smooth={true}
                                duration={700}
                                onClick={() => setIsOpen(false)}
                                className="text-2xl font-light uppercase tracking-widest hover:text-accent cursor-pointer"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
