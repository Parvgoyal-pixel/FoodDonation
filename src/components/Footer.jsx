import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, Facebook, Twitter, Instagram, Linkedin, Send } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 font-sans pt-20 pb-10 overflow-hidden relative">
            {/* Decorative Background Elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-20">
                <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-emerald-500 rounded-full blur-[128px]"></div>
                <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600 rounded-full blur-[128px]"></div>
            </div>

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
                    
                    {/* Brand Column */}
                    <div className="lg:col-span-4 space-y-6">
                        <Link to="/" className="flex items-center gap-2 group">
                            <div className="bg-gradient-to-br from-emerald-500 to-teal-400 p-2.5 rounded-xl group-hover:scale-110 transition-transform">
                                <Heart className="text-white fill-current" size={24} />
                            </div>
                            <span className="text-2xl font-black text-white tracking-tight">
                                Nourish<span className="text-emerald-400">Map</span>
                            </span>
                        </Link>
                        <p className="text-slate-400 leading-relaxed text-lg max-w-sm">
                            Bridging the gap between surplus and scarcity. We connect food donors with local shelters to fight hunger and reduce waste.
                        </p>
                        <div className="flex gap-4 pt-2">
                            <SocialLink icon={Facebook} />
                            <SocialLink icon={Twitter} />
                            <SocialLink icon={Instagram} />
                            <SocialLink icon={Linkedin} />
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold text-lg mb-6">Explore</h4>
                        <ul className="space-y-4">
                            <FooterLink to="/" label="Home" />
                            <FooterLink to="/mission" label="Our Mission" />
                            <FooterLink to="/map" label="Live Map" />
                            <FooterLink to="/contact" label="Contact Us" />
                        </ul>
                    </div>

                    {/* Legal Links */}
                    <div className="lg:col-span-2">
                        <h4 className="text-white font-bold text-lg mb-6">Legal</h4>
                        <ul className="space-y-4">
                            <FooterLink to="/privacy" label="Privacy Policy" />
                            <FooterLink to="/terms" label="Terms of Service" />
                            <FooterLink to="/cookies" label="Cookie Policy" />
                            <FooterLink to="/impact" label="Impact Report" />
                        </ul>
                    </div>

                    {/* Newsletter */}
                    <div className="lg:col-span-4">
                        <h4 className="text-white font-bold text-lg mb-6 tracking-tight">Stay Updated</h4>
                        <p className="text-slate-400 mb-8 leading-relaxed">Join our community of changemakers. Get the latest updates on our impact.</p>
                        <form className="relative max-w-sm group">
                            <input 
                                type="email" 
                                placeholder="Enter your email" 
                                className="w-full pl-6 pr-16 py-4 bg-slate-800/50 border border-slate-700 rounded-full focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 text-white placeholder:text-slate-500 transition-all hover:bg-slate-800 hover:border-slate-600"
                            />
                            <button 
                                type="button"
                                className="absolute right-2 top-2 p-2.5 bg-emerald-500 hover:bg-emerald-400 text-white rounded-full transition-all shadow-lg shadow-emerald-500/20 hover:scale-105 active:scale-95"
                            >
                                <Send size={18} />
                            </button>
                        </form>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-slate-500">
                    <p>&copy; {new Date().getFullYear()} NourishMap Foundation. All rights reserved.</p>
                    <div className="flex gap-8">
                        <span className="hover:text-emerald-400 cursor-pointer transition-colors">Made with ❤️ for Humanity</span>
                    </div>
                </div>
            </div>
        </footer>
    );
};

const SocialLink = ({ icon: Icon }) => (
    <a href="#" className="p-3 bg-slate-800 hover:bg-emerald-500 text-slate-400 hover:text-white rounded-xl transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-emerald-500/20">
        <Icon size={20} />
    </a>
);

const FooterLink = ({ to, label }) => (
    <li>
        <Link to={to} className="text-slate-400 hover:text-emerald-400 transition-colors font-medium hover:pl-1 block">
            {label}
        </Link>
    </li>
);

export default Footer;
