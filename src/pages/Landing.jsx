import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Heart, ArrowRight, AlertTriangle, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';

// Import local images
import heroBg from '../assets/images/Header.png';
import orphanageImg from '../assets/images/orphanage_real.jpg';
import oldAgeImg from '../assets/images/oldage_real.jpg';
import homelessImg from '../assets/images/homeless_real.jpg';
import realityImg from '../assets/images/hunger_reality.png';
import communityImg from '../assets/images/header_bg.png';
import volunteerImg from '../assets/images/volunteer.png';
import childEatingImg from '../assets/images/child_eating.png';

const fadeInUp = {
    hidden: { opacity: 0, y: 60 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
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

const Landing = () => {
    return (
        <div className="landing-page overflow-x-hidden">
            {/* Hero Section with Parallax Effect */}
            <section className="hero relative flex items-center justify-center min-h-[90vh] overflow-hidden">
                <div 
                    className="absolute inset-0 bg-cover bg-center bg-no-repeat transform scale-105"
                    style={{ backgroundImage: `url(${heroBg})` }}
                >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/60 to-black/30"></div>
                </div>

                <div className="container relative z-10 flex flex-col items-center text-center px-4">
                    <motion.div 
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                        className="glass px-6 py-2 rounded-full mb-6 border border-white/10 bg-white/5 text-orange-300 font-bold tracking-widest uppercase text-xs sm:text-sm backdrop-blur-md"
                    >
                        Join the Movement to End Hunger
                    </motion.div>
                    
                    <motion.h1 
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="text-5xl md:text-7xl lg:text-8xl font-black leading-tight text-white mb-6 drop-shadow-2xl"
                    >
                        Feed India. <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-amber-600">
                            Feed Hope.
                        </span>
                    </motion.h1>

                    <motion.p 
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="text-lg md:text-2xl text-gray-200 max-w-2xl mb-10 font-light leading-relaxed"
                    >
                        Connect directly with local langars, shelters, and orphanages. 
                        Your surplus food can save a life today.
                    </motion.p>
                    
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                        className="flex flex-col sm:flex-row gap-4"
                    >
                        <Link to="/login" className="group relative px-8 py-4 bg-orange-600 text-white font-bold rounded-full overflow-hidden shadow-lg hover:shadow-orange-500/50 transition-all duration-300">
                            <span className="relative z-10 flex items-center gap-2 text-lg">
                                Donate Food Now <ArrowRight className="group-hover:translate-x-1 transition-transform" />
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-orange-500 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </Link>
                        <Link to="/register" className="px-8 py-4 bg-white/10 backdrop-blur-md border border-white/20 text-white font-bold rounded-full hover:bg-white/20 transition-all duration-300 text-lg">
                            Register as Volunteer
                        </Link>
                    </motion.div>
                </div>
            </section>

            {/* Impact Stats */}
            <section className="py-20 bg-white relative z-20 -mt-10 rounded-t-[3rem] shadow-2xl">
                <div className="container">
                    <motion.div 
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {[
                            { icon: Heart, val: "8B+", label: "Pounds Rescued", color: "text-green-500", bg: "bg-green-100" },
                            { icon: Users, val: "350+", label: "Partner Agencies", color: "text-blue-500", bg: "bg-blue-100" },
                            { icon: MapPin, val: "50", label: "States Covered", color: "text-amber-500", bg: "bg-amber-100" }
                        ].map((stat, idx) => (
                            <motion.div key={idx} variants={fadeInUp} className="flex flex-col items-center text-center p-6 rounded-2xl hover:bg-gray-50 transition-colors">
                                <div className={`p-4 rounded-full ${stat.bg} ${stat.color} mb-4`}>
                                    <stat.icon size={40} />
                                </div>
                                <h3 className="text-4xl md:text-5xl font-black text-gray-800 mb-2">{stat.val}</h3>
                                <p className="text-gray-500 font-medium uppercase tracking-wide">{stat.label}</p>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* Who We Help */}
            <section className="py-24 bg-orange-50">
                <div className="container">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-center mb-16"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">Who We Help</h2>
                        <div className="w-24 h-1.5 bg-orange-500 mx-auto rounded-full"></div>
                        <p className="mt-6 text-xl text-gray-600 max-w-2xl mx-auto">
                            We ensure your support reaches the most vulnerable members of our society with dignity and care.
                        </p>
                    </motion.div>
                    
                    <motion.div 
                        variants={staggerContainer}
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                        className="grid grid-cols-1 md:grid-cols-3 gap-8"
                    >
                        {[
                            { img: orphanageImg, title: "Orphanage Homes", desc: "Providing nutritious meals and happiness to children in orphanages." },
                            { img: oldAgeImg, title: "Old Age Homes", desc: "Delivering respect and comfort food to our elders who have been abandoned." },
                            { img: homelessImg, title: "Homeless Families", desc: "Supporting migrant labor families and those living on the streets." }
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx} 
                                variants={fadeInUp}
                                whileHover={{ y: -10 }}
                                className="bg-white rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-300"
                            >
                                <div className="h-64 overflow-hidden">
                                    <img src={item.img} alt={item.title} className="w-full h-full object-cover transform hover:scale-110 transition-transform duration-700" />
                                </div>
                                <div className="p-8">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-3">{item.title}</h3>
                                    <p className="text-gray-600 leading-relaxed">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </section>

            {/* The Reality (Parallax) */}
            <section className="relative py-32 bg-fixed bg-cover bg-center flex items-center" style={{ backgroundImage: `url(${realityImg})` }}>
                <div className="absolute inset-0 bg-gray-900/90"></div>
                <div className="container relative z-10">
                    <div className="max-w-4xl mx-auto text-center">
                        <motion.div 
                            initial={{ opacity: 0, scale: 0.8 }}
                            whileInView={{ opacity: 1, scale: 1 }}
                            viewport={{ once: true }}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-red-500/50 bg-red-500/10 text-red-400 font-bold uppercase text-xs tracking-widest mb-8"
                        >
                            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></span>
                            The Global Reality
                        </motion.div>
                        
                        <motion.h2 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-4xl md:text-6xl font-black text-white mb-16 leading-tight"
                        >
                            Hunger kills more people than <span className="text-orange-500">AIDS, malaria</span> and terrorism combined.
                        </motion.h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
                            {[
                                { icon: AlertTriangle, val: "190 Million+", text: "Indians go to bed hungry every single night.", color: "text-red-500", border: "border-red-500/30" },
                                { icon: Users, val: "1/3rd", text: "Of the world's malnourished children live in India.", color: "text-orange-500", border: "border-orange-500/30" }
                            ].map((stat, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: idx === 0 ? -50 : 50 }}
                                    whileInView={{ opacity: 1, x: 0 }}
                                    viewport={{ once: true }}
                                    className={`p-8 rounded-3xl bg-white/5 backdrop-blur-sm border ${stat.border} hover:bg-white/10 transition-colors`}
                                >
                                    <stat.icon className={`w-12 h-12 ${stat.color} mb-6 mx-auto`} />
                                    <h4 className="text-5xl font-black text-white mb-4">{stat.val}</h4>
                                    <p className="text-xl text-gray-300 font-medium">{stat.text}</p>
                                </motion.div>
                            ))}
                        </div>

                        <motion.div
                             initial={{ opacity: 0, y: 20 }}
                             whileInView={{ opacity: 1, y: 0 }}
                             viewport={{ once: true }}
                        >
                            <Link to="/register" className="inline-flex items-center gap-3 px-10 py-5 bg-gradient-to-r from-orange-600 to-red-600 text-white text-xl font-bold rounded-full shadow-lg hover:shadow-orange-500/40 hover:-translate-y-1 transition-all duration-300">
                                Join the Rescue Mission <ArrowRight />
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </section>

             {/* How It Works */}
             <section className="py-24 bg-slate-50">
                <div className="container">
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        className="text-center mb-20"
                    >
                        <h2 className="text-4xl md:text-5xl font-bold text-gray-900">How It Works</h2>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {[
                            { step: "01", title: "Post Donation", desc: "Share details about your surplus food donation through our app." },
                            { step: "02", title: "Match & Rescue", desc: "A volunteer or partner agency matches with your donation and picks it up." },
                            { step: "03", title: "Track Impact", desc: "See exactly where your food went and how many meals you provided." }
                        ].map((item, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 30 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="relative p-10 bg-white rounded-3xl shadow-xl border border-gray-100"
                            >
                                <div className="absolute -top-10 left-10 text-8xl font-black text-gray-100/80 select-none pb-4">{item.step}</div>
                                <div className="relative z-10 mt-6">
                                    <h3 className="text-2xl font-bold text-gray-800 mb-4">{item.title}</h3>
                                    <p className="text-gray-600 text-lg">{item.desc}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
