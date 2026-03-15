import React, { useState, useEffect } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { motion } from 'framer-motion';
import {
    Heart,
    ArrowRight,
    Users,
    TrendingUp,
    Zap,
    ShieldCheck,
    Clock,
    Award
} from 'lucide-react';

const fadeInUp = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1
        }
    }
};

const Home = () => {
    const { currentUser } = useData();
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
        <div className="min-h-screen bg-slate-50 overflow-x-hidden">
            {/* Header / Hero Section */}
            <section className="bg-slate-900 pt-32 pb-20 relative overflow-hidden text-white">
                <div className="absolute top-0 right-0 w-96 h-96 bg-orange-500/10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2"></div>

                <div className="container relative z-10">
                    <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
                        <motion.div 
                            initial={{ opacity: 0, x: -30 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.8 }}
                            className="flex-1 text-center lg:text-left"
                        >
                            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-emerald-500/30 mb-6 backdrop-blur-sm">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                                <span className="text-xs font-bold uppercase tracking-widest text-emerald-400">Community Hub</span>
                            </div>
                            <h1 className="text-5xl md:text-6xl font-black leading-tight mb-6 tracking-tight">
                                Feed Hope, <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">{currentUser.name.split(' ')[0]}!</span>
                            </h1>
                            <p className="text-xl text-slate-400 max-w-lg mb-10 font-medium leading-relaxed mx-auto lg:mx-0">
                                Your actions today Ripple across the community. Connect, share, and track our collective impact.
                            </p>

                            <div className="flex flex-wrap gap-4 justify-center lg:justify-start">
                                <Link 
                                    to={currentUser.role === 'donor' ? '/donor-dashboard' : '/receiver-dashboard'} 
                                    className="px-8 py-4 bg-gradient-to-br from-emerald-500 to-emerald-700 text-white font-bold rounded-2xl shadow-lg hover:shadow-emerald-500/30 hover:-translate-y-1 transition-all flex items-center gap-2"
                                >
                                    Go to {currentUser.role === 'donor' ? 'Donation Tool' : 'Agency Portal'} <ArrowRight size={20} />
                                </Link>
                                <button className="px-8 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-2xl hover:bg-white/10 transition-all">
                                    View Global Map
                                </button>
                            </div>
                        </motion.div>

                        <motion.div 
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                            className="hidden lg:grid grid-cols-2 gap-6 flex-1"
                        >
                            {stats.map((stat, i) => (
                                <motion.div key={i} variants={fadeInUp} className="bg-white/5 backdrop-blur-md border border-white/10 p-6 rounded-3xl flex flex-col justify-center min-h-[160px] shadow-xl hover:bg-white/10 transition-colors">
                                    <div className={`text-4xl font-black ${stat.color} mb-1`}>{stat.value}</div>
                                    <div className="text-sm font-bold uppercase tracking-widest text-slate-400">{stat.label}</div>
                                    {stat.unit && <div className="text-[10px] font-bold text-slate-500 mt-2">{stat.unit.toUpperCase()} RESCUED</div>}
                                </motion.div>
                            ))}
                            <motion.div variants={fadeInUp} className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/20 p-6 rounded-3xl flex items-center justify-center text-center shadow-xl">
                                <div>
                                    <div className="bg-white/10 w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 text-orange-400">
                                        <Award size={24} />
                                    </div>
                                    <div className="text-xs font-black uppercase tracking-widest text-white/70">Next Milestone</div>
                                    <div className="text-lg font-bold text-white">50k KG Rescue</div>
                                </div>
                            </motion.div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Main Content Feed Area */}
            <section className="py-12 -mt-16 relative z-20">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Activity Feed Column */}
                        <motion.div 
                            initial={{ opacity: 0, y: 40 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4, duration: 0.6 }}
                            className="lg:col-span-2"
                        >
                            <div className="bg-white rounded-[2rem] shadow-xl p-8 border border-slate-100">
                                <div className="flex items-center justify-between mb-8">
                                    <h2 className="text-2xl font-black flex items-center gap-3 text-slate-800">
                                        <Zap className="text-orange-500" fill="currentColor" /> Community Pulse
                                    </h2>
                                    <button className="text-sm font-bold text-emerald-600 hover:text-emerald-700 uppercase tracking-wider">Live Feed</button>
                                </div>

                                <div className="flex flex-col gap-6">
                                    {activityFeed.map((item) => (
                                        <div key={item.id} className="flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-all border border-transparent hover:border-slate-100 group">
                                            <div className="w-12 h-12 rounded-xl bg-slate-100 flex items-center justify-center text-slate-400 group-hover:bg-emerald-500 group-hover:text-white transition-all shadow-sm">
                                                {item.icon}
                                            </div>
                                            <div className="flex-1">
                                                <div className="flex justify-between items-start">
                                                    <p className="font-medium text-slate-600">
                                                        {item.user && <span className="font-bold text-slate-900 mr-1">{item.user}</span>}
                                                        {item.action} <span className="text-emerald-600 font-bold">{item.target}</span>
                                                    </p>
                                                    <span className="text-[10px] font-bold text-slate-400 uppercase whitespace-nowrap ml-4 flex items-center gap-1">
                                                        <Clock size={12} /> {item.time}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <button className="w-full py-4 mt-8 bg-slate-50 rounded-2xl text-slate-500 font-bold uppercase tracking-widest text-xs hover:bg-slate-100 transition-all border border-dashed border-slate-200">
                                    Load Older Activity
                                </button>
                            </div>
                        </motion.div>

                        {/* Sidebar */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.6, duration: 0.6 }}
                            className="flex flex-col gap-8"
                        >
                            {/* Top Heroes Card */}
                            <div className="bg-white rounded-[2rem] shadow-xl p-8 border border-slate-100">
                                <h3 className="text-xl font-black mb-6 flex items-center gap-2 text-slate-800">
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
                                                <span className="font-bold text-slate-700">{hero.name}</span>
                                            </div>
                                            <span className="text-sm font-black text-emerald-600">{hero.score}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Quick Action Card */}
                            <div className="bg-gradient-to-br from-orange-500 to-red-600 text-white p-8 rounded-[2rem] shadow-xl relative overflow-hidden">
                                <div className="absolute -bottom-6 -right-6 opacity-20">
                                    <Zap size={120} fill="white" />
                                </div>
                                <h3 className="text-xl font-black mb-2 relative z-10">Want to jump in?</h3>
                                <p className="text-orange-100 text-sm mb-6 font-medium relative z-10">Quick link to start a new donation pledge.</p>
                                <Link to="/donor-dashboard" className="bg-white text-orange-600 font-black px-6 py-3 rounded-xl text-xs uppercase tracking-widest inline-block shadow-lg hover:bg-orange-50 transition-all relative z-10">
                                    Pledge Now
                                </Link>
                            </div>

                            {/* Tips card */}
                            <div className="bg-slate-800 text-slate-300 p-8 rounded-[2rem] shadow-xl">
                                <h4 className="text-white font-black uppercase tracking-widest text-xs mb-4">Rescue Tip of the Day</h4>
                                <p className="text-sm leading-relaxed italic">
                                    "When donating grains, ensure they are sealed in dry, moisture-proof containers to maximize freshness during transit."
                                </p>
                            </div>
                        </motion.div>

                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
