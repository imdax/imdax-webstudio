import React from 'react';
import { FaEnvelope, FaLinkedin, FaGithub, FaTwitter } from 'react-icons/fa';

const Contact = () => {
    return (
        <section id="contact" className="h-screen w-full flex flex-col justify-between bg-dark relative pt-20">
            <div className="flex-grow flex items-center justify-center">
                <div className="container mx-auto px-6 flex flex-col md:flex-row gap-16 items-center">
                    <div className="md:w-1/2">
                        <h2 className="text-5xl md:text-7xl font-heading font-light text-white mb-8">
                            Let's <br />
                            <span className="font-bold text-accent">Collaborate.</span>
                        </h2>
                        <p className="text-secondary text-xl font-light mb-12 max-w-md">
                            Ready to elevate your digital presence? We are currently accepting new projects for Q4.
                        </p>

                        <div className="space-y-6">
                            <a href="mailto:hello@imdax.com" className="text-2xl text-white hover:text-accent transition-colors flex items-center gap-4">
                                <FaEnvelope className="text-accent" />
                                hello@imdax.com
                            </a>
                            <div className="flex gap-6 pt-6">
                                <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaGithub size={24} /></a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaLinkedin size={24} /></a>
                                <a href="#" className="text-gray-400 hover:text-white transition-colors"><FaTwitter size={24} /></a>
                            </div>
                        </div>
                    </div>

                    <div className="md:w-1/2 w-full">
                        <form className="space-y-6">
                            <div className="grid grid-cols-2 gap-6">
                                <input type="text" placeholder="Name" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-accent focus:outline-none transition-colors placeholder-gray-600" />
                                <input type="email" placeholder="Email" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-accent focus:outline-none transition-colors placeholder-gray-600" />
                            </div>
                            <input type="text" placeholder="Subject" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-accent focus:outline-none transition-colors placeholder-gray-600" />
                            <textarea rows="4" placeholder="Message" className="w-full bg-transparent border-b border-white/20 py-4 text-white focus:border-accent focus:outline-none transition-colors placeholder-gray-600 resize-none"></textarea>

                            <button type="submit" className="px-10 py-4 bg-white text-primary font-bold uppercase tracking-widest hover:bg-accent transition-colors duration-300 mt-4">
                                Send Inquiry
                            </button>
                        </form>
                    </div>
                </div>
            </div>

            {/* Integrated Footer */}
            <footer className="w-full py-8 border-t border-white/5">
                <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-xs text-gray-600 uppercase tracking-widest">
                    <p>&copy; {new Date().getFullYear()} Imdax Webstudio.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <a href="#" className="hover:text-white transition-colors">Privacy</a>
                        <a href="#" className="hover:text-white transition-colors">Terms</a>
                    </div>
                </div>
            </footer>
        </section>
    );
};

export default Contact;
