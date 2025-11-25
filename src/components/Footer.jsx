import React from 'react';

const Footer = () => {
    return (
        <footer className="bg-primary py-8 border-t border-white/5">
            <div className="container mx-auto px-6 text-center">
                <p className="text-gray-500 text-sm">
                    © {new Date().getFullYear()} Portfolio. All rights reserved.
                </p>
                <p className="text-gray-600 text-xs mt-2">
                    Built with React, Tailwind CSS & GSAP
                </p>
            </div>
        </footer>
    );
};

export default Footer;
