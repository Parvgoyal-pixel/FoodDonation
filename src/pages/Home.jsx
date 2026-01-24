import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import {
    Heart,
    ArrowRight,
    Users,
    TrendingUp,
    MessageSquare,
    Zap,
    ShieldCheck,
    ExternalLink,
    Clock,
    Award
} from 'lucide-react';

const Home = () => {
    const { currentUser, donations, receivers } = useData();
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    if (!currentUser) return <Navigate to="/login" />;

    // Generate some mock global activity
    const activityFeed = [
        { id: 1, type: 'donation', user: 'Anita S.', action: 'donated 15kg of Rice', target: 'Hope Orphanage', time: '2 mins ago', icon: <Heart size={16} /> },
        { id: 2, type: 'status', action: 'City Shelter marked delivery as', target: 'Received', time: '15 mins ago', icon: <ShieldCheck size={16} /> },
        { id: 3, type: 'new_partner', action: 'New Agency joined:', target: 'Mercy Kitchen', time: '1 hour ago', icon: <Users size={16} /> },
        { id: 4, type: 'milestone', action: 'Community reached', target: '10,000 Meals this month', time: '3 hours ago', icon: <TrendingUp size={16} /> },
    ];

    const stats = [
        { label: 'Global Rescues', value: '45,280', unit: 'kg', color: 'text-emerald-500' },
        { label: 'Active Agencies', value: '312', unit: '', color: 'text-blue-500' },
        { label: 'Lives Impacted', value: '180K+', unit: '', color: 'text-orange-500' },
    ];

    return (
        <div className="min-h-screen bg-[#f8fafc]">
            {/* Header / Hero Section */}
            <section className="bg-premium-dark py-20 relative overflow-hidden" style={{ color: 'white' }}>
                <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '400px', height: '400px', background: 'rgba(249, 115, 22, 0.1)', filter: 'blur(100px)', borderRadius: '50%' }}></div>
                <div style={{ position: 'absolute', bottom: '-10%', left: '-5%', width: '300px', height: '300px', background: 'rgba(59, 130, 246, 0.05)', filter: 'blur(100px)', borderRadius: '50%' }}></div>

                <div className="container relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-xl">
                        <div style={{ flex: 1 }}>
                            <div className="inline-flex items-center gap-sm px-4 py-2 rounded-full glass-effect mb-6 border border-emerald-500/30">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Community Hub</span>
                            </div>
                            <h1 style={{ fontSize: '3.5rem', fontWeight: '900', lineHeight: 1.1, marginBottom: '1.5rem', letterSpacing: '-1.5px' }}>
                                Feed Hope, <span className="text-gradient-orange">{currentUser.name.split(' ')[0]}!</span>
                            </h1>
                            <p style={{ fontSize: '1.25rem', color: '#94a3b8', maxWidth: '550px', marginBottom: '2.5rem', fontWeight: '500' }}>
                                Your actions today Ripple across the community. Connect, share, and track our collective impact.
                            </p>

                            <div className="flex flex-wrap gap-md">
                                <Link to={currentUser.role === 'donor' ? '/donor-dashboard' : '/receiver-dashboard'} className="btn btn-primary px-8 py-4 shadow-lg hover-glow-orange" style={{ borderRadius: '16px', background: 'linear-gradient(135deg, #10b981 0%, #059669 100%)', border: 'none' }}>
                                    Go to {currentUser.role === 'donor' ? 'Donation Tool' : 'Agency Portal'} <ArrowRight size={20} className="ml-2" />
                                </Link>
                                <button className="glass-effect px-8 py-4 rounded-2x text-white font-bold hover:bg-white/10 transition-all" style={{ borderRadius: '16px' }}>
                                    View Global Map
                                </button>
                            </div>
                        </div>

                        <div className="hidden lg:grid grid-cols-2 gap-6" style={{ flex: 1 }}>
                            {stats.map((stat, i) => (
                                <div key={i} className={`glass-card p-6 flex flex-col justify-center animate-delay-${i} animate-float shadow-xl`} style={{ minHeight: '160px' }}>
                                    <div className={`text-4xl font-black ${stat.color} mb-1`}>{stat.value}</div>
                                    <div className="text-sm font-black uppercase tracking-widest text-[#94a3b8]">{stat.label}</div>
                                    {stat.unit && <div className="text-[10px] font-bold text-slate-500 mt-1">{stat.unit.toUpperCase()} RESCUED</div>}
                                </div>
                            ))}
                            <div className="glass-card p-6 flex items-center justify-center bg-gradient-to-br from-orange-500/20 to-red-500/20 shadow-xl">
                                <div className="text-center">
                                    <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3">
                                        <Award size={24} className="text-orange-400" />
                                    </div>
                                    <div className="text-xs font-black uppercase tracking-widest">Next Milestone</div>
                                    <div className="text-lg font-bold">50k KG Rescue</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Main Content Feed Area */}
            <section className="py-12" style={{ marginTop: '-4rem' }}>
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">

                        {/* Activity Feed Column */}
                        <div className="lg:col-span-2">
                            <div className="card border-none shadow-xl p-8 bg-white" style={{ borderRadius: '2rem' }}>
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-2xl font-black flex items-center gap-sm">
                                        <Zap className="text-orange-500" fill="currentColor" /> Community Pulse
                                    </h2>
                                    <button className="text-sm font-bold text-primary hover:underline uppercase tracking-wider">Live Feed</button>
                                </div>

                                <div className="flex flex-col gap-6">
                                    {activityFeed.map((item) => (
                                        <div key={item.id} className="flex items-start gap-md p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-primary group-hover:text-white transition-all shadow-sm">
                                                {item.icon}
                                            </div>
                                            <div style={{ flex: 1 }}>
                                                <div className="flex justify-between items-start">
                                                    <p className="font-semibold text-slate-700">
                                                        {item.user && <span className="font-black text-slate-900 mr-1">{item.user}</span>}
                                                        {item.action} <span className="text-primary font-black underline decoration-2">{item.target}</span>
                                                    </p>
                                                    <span className="text-[10px] font-black text-slate-300 uppercase whitespace-nowrap ml-4 flex items-center gap-1">
                                                        <Clock size={12} /> {item.time}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="w-full py-4 mt-8 bg-slate-50 rounded-2xl text-slate-500 font-black uppercase tracking-widest text-xs hover:bg-slate-100 transition-all border border-dashed border-slate-200">
                                    Load Older Activity
                                </button>
                            </div>
                        </div>

                        {/* Side Sidebar - Top Heroes & Quick Tips */}
                        <div className="flex flex-col gap-lg">
                            {/* Top Heroes Card */}
                            <div className="card border-none shadow-xl p-8 bg-white" style={{ borderRadius: '2rem' }}>
                                <h3 className="text-xl font-black mb-6 flex items-center gap-sm">
                                    <Award className="text-yellow-500" /> This Week's Heroes
                                </h3>
                                <div className="flex flex-col gap-4">
                                    {[
                                        { name: 'Sameer K.', score: '420kg', color: 'bg-yellow-100 text-yellow-600' },
                                        { name: 'Hope Agency', score: '380kg', color: 'bg-slate-100 text-slate-600' },
                                        { name: 'Anita Roy', score: '310kg', color: 'bg-orange-100 text-orange-600' },
                                    ].map((hero, i) => (
                                        <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-all">
                                            <div className="flex items-center gap-3">
                                                <div className={`w-8 h-8 rounded-lg ${hero.color} flex items-center justify-center font-black text-xs`}>{i + 1}</div>
                                                <span className="font-bold text-slate-800">{hero.name}</span>
                                            </div>
                                            <span className="text-sm font-black text-emerald-600">{hero.score}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Action Card */}
                            <div className="card border-none shadow-xl bg-orange-600 text-white p-8 relative overflow-hidden" style={{ borderRadius: '2rem' }}>
                                <div style={{ position: 'absolute', bottom: '-20px', right: '-20px', opacity: 0.2 }}>
                                    <Zap size={100} fill="white" />
                                </div>
                                <h3 className="text-xl font-black mb-2">Want to jump in?</h3>
                                <p className="text-orange-100 text-sm mb-6 font-medium">Quick link to start a new donation pledge.</p>
                                <Link to="/donor-dashboard" className="bg-white text-orange-600 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest inline-block shadow-lg hover:bg-orange-50 transition-all">
                                    Pledge Now
                                </Link>
                            </div>

                            {/* Tips card */}
                            <div className="card border-none shadow-xl p-8 bg-slate-800 text-slate-300" style={{ borderRadius: '2rem' }}>
                                <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4">Rescue Tip of the Day</h4>
                                <p className="text-sm leading-relaxed italic">
                                    "When donating grains, ensure they are sealed in dry, moisture-proof containers to maximize freshness during transit."
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
