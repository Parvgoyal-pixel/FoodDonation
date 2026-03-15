import React from 'react';
import { motion } from 'framer-motion';
import { Target, Heart, Users, Globe, ArrowRight, ShieldCheck, Leaf } from 'lucide-react';
import { Link } from 'react-router-dom';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const About = () => {
    return (
        <div className="min-h-screen bg-slate-50 overflow-x-hidden pt-28">
            {/* Hero Section */}
            <section className="relative py-20 bg-slate-900 text-white overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
                    <div className="absolute top-[-10%] right-[-5%] w-96 h-96 bg-emerald-500/20 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-3xl"></div>
                </div>

                <div className="container relative z-10 text-center px-4">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-8 backdrop-blur-md">
                            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
                            <span className="text-xs font-bold uppercase tracking-widest text-orange-200">Our Mission</span>
                        </div>
                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-tight">
                            Bridging the Gap Between <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-blue-500">Abundance & Need</span>
                        </h1>
                        <p className="text-xl text-slate-300 max-w-3xl mx-auto leading-relaxed font-light">
                            We exist to solve a paradox: In a world where we produce enough food to feed everyone, millions still go to bed hungry.
                            NourishMap is the technology layer that connects surplus to scarcity.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* The Problem & Solution */}
            <section className="py-24">
                <div className="container">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <motion.div 
                            initial={{ opacity: 0, x: -50 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                        >
                            <h2 className="text-4xl font-bold text-slate-900 mb-6">The Reality</h2>
                            <p className="text-lg text-slate-600 mb-8 leading-relaxed">
                                Approximately <span className="font-bold text-red-500">40% of all food produced</span> is wasted, while <span className="font-bold text-orange-500">1 in 9 people</span> struggle with hunger. This isn't just a logistics issue; it's a humanitarian crisis.
                            </p>
                            <div className="flex flex-col gap-6">
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-red-500">
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-red-500 rounded-full"></div> Food Waste</h3>
                                    <p className="text-slate-500 text-sm">Billions of pounds of perfectly good food end up in landfills, releasing methane and wasting resources.</p>
                                </div>
                                <div className="bg-white p-6 rounded-2xl shadow-lg border-l-4 border-orange-500">
                                    <h3 className="font-bold text-lg mb-2 flex items-center gap-2"><div className="w-2 h-2 bg-orange-500 rounded-full"></div> Food Insecurity</h3>
                                    <p className="text-slate-500 text-sm">Millions of families have to choose between buying food and paying for rent or medicine.</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div 
                            initial={{ opacity: 0, scale: 0.9 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8 }}
                            className="relative"
                        >
                            <div className="absolute inset-0 bg-gradient-to-tr from-emerald-500 to-blue-600 rounded-[2rem] transform rotate-3 opacity-20"></div>
                            <div className="bg-white p-10 rounded-[2rem] shadow-2xl relative border border-slate-100">
                                <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mb-6">
                                    <Target size={32} />
                                </div>
                                <h3 className="text-3xl font-black text-slate-800 mb-4">Our Goal</h3>
                                <p className="text-slate-600 text-lg leading-relaxed mb-8">
                                    To create a <span className="font-bold text-emerald-600">zero-hunger world</span> by making food rescue as easy as ordering a cab. We leverage technology to route surplus food from donors directly to nearby shelters in real-time.
                                </p>
                                <div className="flex gap-4">
                                    <div className="flex-1 text-center p-4 bg-slate-50 rounded-xl">
                                        <div className="text-2xl font-black text-emerald-600">Zero</div>
                                        <div className="text-xs uppercase font-bold text-slate-400">Waste Policy</div>
                                    </div>
                                    <div className="flex-1 text-center p-4 bg-slate-50 rounded-xl">
                                        <div className="text-2xl font-black text-blue-600">100%</div>
                                        <div className="text-xs uppercase font-bold text-slate-400">Transparency</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Core Values */}
            <section className="py-24 bg-slate-900 text-white relative overflow-hidden">
                <div className="container relative z-10">
                    <div className="text-center max-w-3xl mx-auto mb-20">
                        <h2 className="text-4xl font-bold mb-6">What Drives Us</h2>
                        <p className="text-slate-400 text-lg">Our core values guide every decision we make, from the code we write to the partnerships we build.</p>
                    </div>

                    <motion.div 
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: Heart, title: "Dignity First", desc: "We believe food is a basic human right. Every delivery is handled with respect and care for the recipients.", color: "text-red-400" },
                            { icon: ShieldCheck, title: "Trust & Safety", desc: "We verify every donor and recipient to ensure the food network remains safe, reliable, and compliant.", color: "text-blue-400" },
                            { icon: Leaf, title: "Sustainability", desc: "By rescuing food, we're not just feeding people; we're reducing carbon footprints and saving the planet.", color: "text-emerald-400" }
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx}
                                variants={fadeInUp}
                                className="bg-white/5 backdrop-blur-sm border border-white/10 p-8 rounded-3xl hover:bg-white/10 transition-colors"
                            >
                                <item.icon size={40} className={`${item.color} mb-6`} />
                                <h3 className="text-xl font-bold mb-4">{item.title}</h3>
                                <p className="text-slate-400 leading-relaxed">{item.desc}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* CTA */}
            <section className="py-24 bg-emerald-50">
                <div className="container text-center">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        className="max-w-4xl mx-auto bg-white rounded-[3rem] p-12 shadow-2xl border border-emerald-100"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6">Be the Change</h2>
                        <p className="text-xl text-slate-600 mb-10 max-w-2xl mx-auto">
                            Whether you're a restaurant with surplus food, a volunteer with time, or a donor with funds—you can make a difference today.
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-4">
                            <Link to="/register" className="px-10 py-4 bg-emerald-600 text-white font-bold rounded-xl shadow-lg hover:bg-emerald-700 hover:scale-105 transition-all flex items-center justify-center gap-2">
                                Join as Volunteer <Users size={20} />
                            </Link>
                            <Link to="/donor-dashboard" className="px-10 py-4 bg-white text-emerald-600 border-2 border-emerald-100 font-bold rounded-xl hover:bg-emerald-50 hover:border-emerald-200 transition-all flex items-center justify-center gap-2">
                                Donate Food <ArrowRight size={20} />
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>
        </div>
    );
};

export default About;
