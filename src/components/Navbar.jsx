import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Heart, Menu, X, User, LogOut } from 'lucide-react';
import { useData } from '../context/DataContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const { currentUser, logout } = useData();
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const isActive = (path) => location.pathname === path ? 'text-emerald-500 font-bold' : 'text-slate-600 font-medium hover:text-emerald-500';
    const isLanding = location.pathname === '/' || location.pathname === '/home';

    return (
        <motion.nav 
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.5 }}
            className={`fixed top-0 left-0 right-0 z-[5000] transition-all duration-300 ${scrolled || !isLanding ? 'bg-white/90 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'}`}
        >
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-3 group">
                    <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-tr from-emerald-400 to-emerald-600 rounded-2xl text-white shadow-lg shadow-emerald-500/30 group-hover:scale-110 transition-transform">
                        <Heart size={24} fill="currentColor" />
                    </div>
                    <div className="flex flex-col leading-none">
                        <span className={`text-2xl font-black tracking-tight ${scrolled ? 'text-slate-800' : 'text-slate-800 md:text-white mix-blend-difference'}`}>
                            Nourish<span className="text-emerald-500">Map</span>
                        </span>
                        <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-emerald-600">Food Rescue</span>
                    </div>
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-8 bg-white/50 backdrop-blur-md px-8 py-3 rounded-full border border-white/20 shadow-sm">
                        <Link to={currentUser ? "/home" : "/"} className={`text-sm tracking-wide transition-colors ${isActive(currentUser ? '/home' : '/')}`}>Home</Link>
                        <Link to="/about" className={`text-sm tracking-wide transition-colors ${isActive('/about')}`}>Mission</Link>
                        <Link to="/contact" className={`text-sm tracking-wide transition-colors ${isActive('/contact')}`}>Contact</Link>
                    </div>

                    <div className="pl-6 border-l border-slate-200">
                        {currentUser ? (
                            <div className="flex items-center gap-4">
                                <div className="text-right hidden lg:block">
                                    <div className="text-[10px] font-black uppercase tracking-widest text-emerald-500">Logged in as</div>
                                    <div className="text-sm font-bold text-slate-800">{currentUser.name}</div>
                                </div>
                                
                                <Link 
                                    to={
                                        currentUser.role === 'donor' ? '/donor-dashboard' : 
                                        currentUser.role === 'receiver' ? '/receiver-dashboard' : 
                                        '/volunteer-dashboard'
                                    } 
                                    className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-600 hover:bg-emerald-500 hover:text-white transition-all shadow-sm"
                                    title="Dashboard"
                                >
                                    <User size={20} />
                                </Link>

                                <button 
                                    onClick={logout} 
                                    className="px-4 py-2 rounded-xl bg-slate-100 flex items-center gap-2 text-slate-600 font-bold hover:bg-red-50 hover:text-red-600 transition-all shadow-sm group"
                                    title="Logout"
                                >
                                    <span className="hidden lg:inline text-xs uppercase tracking-wider">Logout</span>
                                    <LogOut size={18} className="group-hover:translate-x-1 transition-transform" />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-4">
                                <Link to="/login" className="px-5 py-2.5 rounded-xl font-bold text-slate-600 hover:bg-slate-50 hover:text-emerald-600 transition-all">Login</Link>
                                <Link to="/register" className="px-6 py-2.5 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-600 hover:shadow-emerald-500/30 transition-all transform hover:-translate-y-0.5">
                                    Join Now
                                </Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Toggle */}
                <button 
                    className="md:hidden w-12 h-12 flex items-center justify-center bg-white rounded-xl shadow-lg text-slate-800"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="md:hidden bg-white border-t border-slate-100 shadow-xl overflow-hidden"
                    >
                        <div className="container py-8 flex flex-col gap-6">
                            <Link to="/" onClick={() => setIsOpen(false)} className="text-xl font-bold text-slate-800">Home</Link>
                            <Link to="/about" onClick={() => setIsOpen(false)} className="text-xl font-bold text-slate-800">Mission</Link>
                            <Link to="/contact" onClick={() => setIsOpen(false)} className="text-xl font-bold text-slate-800">Contact</Link>
                            <hr className="border-slate-100" />
                            {currentUser ? (
                                <>
                                    <div className="flex items-center gap-4 py-2">
                                        <div className="w-12 h-12 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-xl">
                                            {currentUser.name[0]}
                                        </div>
                                        <div>
                                            <div className="font-bold text-lg">{currentUser.name}</div>
                                            <div className="text-sm text-slate-500 capitalize">{currentUser.role}</div>
                                        </div>
                                    </div>
                                    <Link 
                                        to={
                                            currentUser.role === 'donor' ? '/donor-dashboard' : 
                                            currentUser.role === 'receiver' ? '/receiver-dashboard' : 
                                            '/volunteer-dashboard'
                                        }
                                        onClick={() => setIsOpen(false)}
                                        className="btn btn-primary w-full justify-center py-4 rounded-xl shadow-lg"
                                    >
                                        Go to Dashboard
                                    </Link>
                                    <button 
                                        onClick={() => { logout(); setIsOpen(false); }}
                                        className="w-full py-4 rounded-xl bg-red-50 text-red-500 font-bold"
                                    >
                                        Logout
                                    </button>
                                </>
                            ) : (
                                <div className="flex flex-col gap-4">
                                    <Link to="/login" onClick={() => setIsOpen(false)} className="w-full py-4 text-center font-bold text-slate-600 border border-slate-200 rounded-xl">Login</Link>
                                    <Link to="/register" onClick={() => setIsOpen(false)} className="btn btn-primary w-full justify-center py-4 rounded-xl shadow-lg">Join Now</Link>
                                </div>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.nav>
    );
};

export default Navbar;
