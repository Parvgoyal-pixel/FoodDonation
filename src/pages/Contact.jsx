import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, User, MessageSquare, ArrowRight, Instagram, Linkedin, Twitter } from 'lucide-react';
import { useToast } from '../context/ToastContext';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const Contact = () => {
    const { showToast } = useToast();
    const [formState, setFormState] = useState({ name: '', email: '', message: '' });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSent, setIsSent] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        
        try {
            const res = await fetch('/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formState)
            });
            
            const data = await res.json();
            
            if (res.ok) {
                setIsSent(true);
                showToast('Message sent successfully! We will get back to you soon.', 'success');
                setFormState({ name: '', email: '', message: '' });
                setTimeout(() => setIsSent(false), 3000);
            } else {
                showToast(data.message || 'Something went wrong', 'error');
            }
        } catch (error) {
            console.error('Error submitting contact form:', error);
            showToast('Failed to send message. Please try again.', 'error');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 pt-28 overflow-x-hidden font-sans">
            {/* Professional Hero Section */}
            <section className="bg-slate-900 text-white pt-28 pb-56 relative overflow-hidden">
                {/* Subtle Abstract Background */}
                <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-30">
                    <div className="absolute top-10 right-10 w-96 h-96 bg-blue-600 rounded-full blur-[128px]"></div>
                    <div className="absolute bottom-10 left-10 w-96 h-96 bg-emerald-600 rounded-full blur-[128px]"></div>
                </div>
                
                <div className="container relative z-10 text-center px-6">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <span className="inline-block py-1 px-3 rounded-full bg-slate-800 border border-slate-700 text-emerald-400 text-xs font-bold uppercase tracking-widest mb-6">
                            Contact Support
                        </span>
                        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
                            Get in touch
                        </h1>
                        <p className="text-lg text-slate-400 max-w-2xl mx-auto font-light leading-relaxed">
                            We're here to help and answer any question you might have. We look forward to hearing from you.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Overlapping Content Container */}
            <div className="container px-4 -mt-32 relative z-20 pb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                    
                    {/* Left Side: Contact Information Cards */}
                    <div className="lg:col-span-4 space-y-6">
                        
                        {/* Info Card */}
                        <motion.div 
                            initial="hidden"
                            whileInView="visible"
                            viewport={{ once: true }}
                            variants={fadeInUp}
                            className="bg-white p-8 rounded-2xl shadow-lg border border-slate-100"
                        >
                            <div>
                                <h3 className="text-xl font-bold text-slate-900 mb-6">Contact Information</h3>
                                <div className="space-y-6">
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg shrink-0">
                                            <Mail size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Email Us</p>
                                            <a href="mailto:hello@nourishmap.org" className="text-sm text-slate-500 hover:text-emerald-600 transition-colors">hello@nourishmap.org</a>
                                            <p className="text-xs text-slate-400 mt-1">We usually reply within 24h.</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-start gap-4">
                                        <div className="p-3 bg-blue-50 text-blue-600 rounded-lg shrink-0">
                                            <MapPin size={20} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-bold text-slate-900">Headquarters</p>
                                            <p className="text-sm text-slate-500 leading-relaxed">
                                                123 Innovation Drive,<br/>
                                                Sector 62, Noida, India 201301
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Social Links */}
                            <div className="mt-8 pt-8 border-t border-slate-100 flex gap-4">
                                <a href="#" className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><Twitter size={18}/></a>
                                <a href="#" className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><Linkedin size={18}/></a>
                                <a href="#" className="p-2 bg-slate-50 text-slate-600 rounded-lg hover:bg-slate-900 hover:text-white transition-all"><Instagram size={18}/></a>
                            </div>
                        </motion.div>

                        {/* Founders Small Card */}
                        <motion.div 
                             initial="hidden"
                             whileInView="visible"
                             viewport={{ once: true }}
                             variants={fadeInUp}
                             className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl overflow-hidden relative"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-3xl"></div>
                            <h3 className="text-lg font-bold mb-6 flex items-center gap-2">
                                <User size={18} className="text-emerald-400"/> Leadership
                            </h3>
                            <div className="space-y-4">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-emerald-400">PR</div>
                                    <div>
                                        <p className="text-sm font-bold">Pratik Raj</p>
                                        <p className="text-xs text-slate-400">Founder</p>
                                    </div>
                                    <a href="tel:+919905790091" className="ml-auto text-slate-400 hover:text-white"><Phone size={14}/></a>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-xs font-bold text-blue-400">PV</div>
                                    <div>
                                        <p className="text-sm font-bold">Parv</p>
                                        <p className="text-xs text-slate-400">Co-Founder</p>
                                    </div>
                                    <a href="tel:+917494925811" className="ml-auto text-slate-400 hover:text-white"><Phone size={14}/></a>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right Side: Contact Form */}
                    <div className="lg:col-span-8">
                        <motion.div 
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="bg-white p-10 lg:p-14 rounded-2xl shadow-xl border border-slate-100"
                        >
                            <div className="mb-8">
                                <h2 className="text-3xl font-bold text-slate-900">Send us a message</h2>
                                <p className="text-slate-500 mt-2">Fill out the form below and we'll get back to you shortly.</p>
                            </div>

                            <form onSubmit={handleSubmit} className="space-y-8">
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Full Name</label>
                                        <input 
                                            type="text" 
                                            required
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all text-slate-800 placeholder:text-slate-400"
                                            placeholder="Eg. John Doe"
                                            value={formState.name}
                                            onChange={e => setFormState({...formState, name: e.target.value})}
                                        />
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-sm font-semibold text-slate-700">Email Address</label>
                                        <input 
                                            type="email" 
                                            required
                                            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all text-slate-800 placeholder:text-slate-400"
                                            placeholder="Eg. john@company.com"
                                            value={formState.email}
                                            onChange={e => setFormState({...formState, email: e.target.value})}
                                        />
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-semibold text-slate-700">Message</label>
                                    <textarea 
                                        required
                                        rows="6"
                                        className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-slate-900 focus:border-transparent outline-none transition-all text-slate-800 placeholder:text-slate-400 resize-none"
                                        placeholder="How can we help you?"
                                        value={formState.message}
                                        onChange={e => setFormState({...formState, message: e.target.value})}
                                    ></textarea>
                                </div>

                                <button 
                                    type="submit" 
                                    disabled={isSubmitting || isSent}
                                    className={`w-full py-4 px-6 font-bold text-lg rounded-xl shadow-lg transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] ${
                                        isSent 
                                        ? 'bg-emerald-500 text-white cursor-default' 
                                        : 'bg-slate-900 text-white hover:bg-slate-800 hover:shadow-xl'
                                    } disabled:opacity-70`}
                                >
                                    {isSubmitting ? (
                                        'Sending...'
                                    ) : isSent ? (
                                        'Message Sent!'
                                    ) : (
                                        <>Send Message <ArrowRight size={18} /></>
                                    )}
                                </button>
                            </form>
                        </motion.div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default Contact;
