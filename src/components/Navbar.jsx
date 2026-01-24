import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { MapPin, Heart, Menu, X, User } from 'lucide-react';
import { useData } from '../context/DataContext';

const Navbar = () => {
    const { currentUser, logout } = useData();
    const [isOpen, setIsOpen] = useState(false);
    const location = useLocation();

    const isActive = (path) => location.pathname === path ? 'text-primary' : '';

    return (
        <nav className="navbar">
            <div className="container flex items-center justify-between">
                <Link to="/" className="flex items-center gap-sm">
                    <div className="flex items-center justify-center w-10 h-10 bg-green-100 rounded-full text-primary">
                        <Heart size={24} fill="currentColor" />
                    </div>
                    <span className="flex flex-col" style={{ lineHeight: 1, marginLeft: '0.5rem' }}>
                        <span style={{ fontSize: '1.4rem', fontWeight: 'bold', letterSpacing: '-0.5px' }}>
                            Nourish<span className="text-primary">Map</span>
                        </span>
                        <span style={{ fontSize: '0.7rem', color: 'var(--color-secondary)', fontWeight: 'bold', letterSpacing: '1px', textTransform: 'uppercase' }}>
                            Food Rescue
                        </span>
                    </span>
                </Link>

                <div className="hidden md:flex items-center gap-md">
                    <div className="flex items-center gap-lg">
                        <Link to={currentUser ? "/home" : "/"} className={`nav-link ${isActive(currentUser ? '/home' : '/')}`}>Home</Link>
                        <Link to="/how-it-works" className={`nav-link ${isActive('/how-it-works')}`}>How It Works</Link>
                    </div>

                    <div style={{ borderLeft: '1px solid var(--color-border)', paddingLeft: '1rem' }} className="flex items-center gap-sm">
                        {currentUser ? (
                            <div className="flex items-center gap-sm">
                                <div className="flex flex-col items-end mr-2" style={{ lineHeight: 1.2 }}>
                                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Active {currentUser.role}</span>
                                    <span className="text-sm font-bold text-slate-700">{currentUser.name}</span>
                                </div>
                                <Link 
                                    to={
                                        currentUser.role === 'donor' ? '/donor-dashboard' : 
                                        currentUser.role === 'receiver' ? '/receiver-dashboard' : 
                                        '/volunteer-dashboard'
                                    } 
                                    className="btn btn-secondary flex items-center shadow-md shadow-blue-100"
                                >
                                    <User size={18} />
                                    Dashboard
                                </Link>
                                <button onClick={logout} className="ml-2 p-2 rounded-xl text-slate-400 hover:text-red-500 hover:bg-red-50 transition-all" title="Logout">
                                    <X size={20} />
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-sm">
                                <Link to="/login" className="btn btn-outline">Login</Link>
                                <Link to="/register" className="btn btn-primary">Sign Up</Link>
                            </div>
                        )}
                    </div>
                </div>

                {/* Mobile Menu Toggle - Simplified for now */}
                <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} style={{ display: 'block' }}>
                    {isOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu Dropdown (Active if open) */}
            {isOpen && (
                <div className="container" style={{ padding: '1rem', borderTop: '1px solid var(--color-border)' }}>
                    <div className="flex flex-col gap-md">
                        <Link to="/" onClick={() => setIsOpen(false)}>Home</Link>
                        <Link to="/how-it-works" onClick={() => setIsOpen(false)}>How It Works</Link>
                        <Link to="/login" onClick={() => setIsOpen(false)} className="btn btn-primary text-center justify-center">Login</Link>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
