import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import { ArrowLeft, User, Mail, Lock, Heart, Truck, Hand, MapPin, Navigation } from 'lucide-react';
import { motion } from 'framer-motion';
import communityImage from '../assets/images/community_share.png';

const Register = () => {
    const { registerUser } = useData();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [isLoadingLoc, setIsLoadingLoc] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
        role: 'donor',
        location: null
    });

    const getLocation = () => {
        setIsLoadingLoc(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData({
                    ...formData,
                    location: {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    }
                });
                setIsLoadingLoc(false);
            }, (error) => {
                console.error("Error getting location: ", error);
                alert("Could not get location. Using default.");
                setFormData({
                    ...formData,
                    location: { lat: 28.6100, lng: 77.2050 } // Default fallback
                });
                setIsLoadingLoc(false);
            });
        } else {
            alert("Geolocation not supported");
            showToast("Geolocation not supported", 'warning'); // Changed from alert
            setIsLoadingLoc(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        // Basic validation
        if (formData.password !== formData.confirmPassword) {
            showToast('Passwords do not match!', 'error');
            return;
        }

        setIsSubmitting(true);
        setError('');

        try {
            const { confirmPassword, ...dataToSend } = formData;
            const finalData = {
                ...dataToSend,
                location: dataToSend.location || { lat: 28.6100, lng: 77.2050 }
            };

            const result = await registerUser(finalData);

            if (result.success) {
                showToast('Registration successful! Welcome to the mission.', 'success');
                const targetRole = result.role || formData.role;
                const rolePath = targetRole === 'donor' ? '/donor-dashboard' :
                    targetRole === 'receiver' ? '/receiver-dashboard' :
                        '/volunteer-dashboard';
                navigate(rolePath);
            } else {
                showToast(result.message || 'Registration failed', 'error');
                setError(result.message);
            }
        } catch (err) {
            console.error("Registration error:", err);
            showToast('Something went wrong. Please try again.', 'error');
            setError('An error occurred');
        } finally {
            setIsSubmitting(false);
        }
    };

    const roleIcons = {
        donor: Heart,
        receiver: Truck, // or maybe Utensils? Truck implies delivery. using Truck for logic provided. 
        volunteer: Hand
    };

    const CurrentRoleIcon = roleIcons[formData.role] || Heart;

    return (
        <div className="flex min-h-screen w-full bg-slate-50 relative overflow-hidden items-center justify-center pt-28 pb-12 px-4">
            {/* Background Decorations (Inverted positions from Login) */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-400/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 z-0"></div>
            <div className="absolute bottom-0 left-0 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 z-0"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row w-full max-w-6xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-[2.5rem] overflow-hidden min-h-[700px] relative z-10 border border-white/50"
            >
                {/* Left Side - Image Area (Inspiring Content) */}
                <div className="hidden md:block md:w-5/12 relative bg-slate-900 overflow-hidden text-white">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-900/40 to-slate-900/80 z-10 mix-blend-multiply"></div>
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                        src={communityImage} // Reusing image 
                        alt="Join Mission"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-20"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-12 z-30">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="w-16 h-1 bg-orange-500 mb-6 rounded-full"></div>
                            <h2 className="text-4xl font-black mb-4 leading-tight">Start Your Journey of Kindness.</h2>
                            <p className="text-slate-300 text-lg leading-relaxed mb-8">
                                Join a network of over <span className="text-white font-bold">10,000+ changemakers</span> bridging the gap between abundance and need.
                            </p>
                            
                            <div className="bg-white/10 backdrop-blur-md p-6 rounded-2xl border border-white/10">
                                <div className="flex items-center gap-4 mb-3">
                                    <div className="p-3 bg-orange-500 rounded-full text-white">
                                        <CurrentRoleIcon size={24} />
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg">You are joining as a</p>
                                        <p className="text-orange-400 font-black uppercase tracking-wider">{formData.role}</p>
                                    </div>
                                </div>
                                <p className="text-xs text-slate-400 leading-relaxed">
                                    {formData.role === 'donor' && "You'll be able to post food donations and track their impact real-time."}
                                    {formData.role === 'receiver' && "You'll get verified to receive notifications about surplus food nearby."}
                                    {formData.role === 'volunteer' && "You'll help transport food from donors to those in need."}
                                </p>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Right Side - Form Area */}
                <div className="w-full md:w-7/12 flex flex-col p-8 md:p-12 relative overflow-y-auto max-h-[90vh] md:max-h-auto">
                    <div className="max-w-md w-full mx-auto my-auto">
                        <motion.div
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-4xl font-black mb-2 text-slate-800 tracking-tight">Create Account</h1>
                            <p className="text-slate-500 mb-8 font-medium">It takes less than a minute to potentially save a life.</p>
                        </motion.div>

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            {/* Role Selection */}
                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-3 block">I want to...</label>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    {[
                                        { id: 'donor', label: 'Donate Food', icon: Heart },
                                        { id: 'receiver', label: 'Receive Food', icon: Truck },
                                        { id: 'volunteer', label: 'Volunteer', icon: Hand }
                                    ].map(role => (
                                        <button
                                            key={role.id}
                                            type="button"
                                            className={`flex flex-col items-center justify-center gap-2 p-4 rounded-xl border transition-all ${
                                                formData.role === role.id 
                                                ? 'bg-slate-900 border-slate-900 text-white shadow-xl scale-105' 
                                                : 'bg-white border-slate-200 text-slate-400 hover:border-slate-300 hover:bg-slate-50'
                                            }`}
                                            onClick={() => setFormData({ ...formData, role: role.id })}
                                        >
                                            <role.icon size={20} className={formData.role === role.id ? 'text-orange-400' : ''} />
                                            <span className="text-xs font-bold uppercase tracking-wider">{role.label}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="relative group">
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="text"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-semibold text-slate-700 placeholder:text-slate-300"
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        placeholder={formData.role === 'donor' ? "Full Name or Organization" : "Organization Name"}
                                    />
                                </div>

                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-semibold text-slate-700 placeholder:text-slate-300"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="email@address.com"
                                    />
                                </div>

                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-semibold text-slate-700 placeholder:text-slate-300"
                                        value={formData.password}
                                        onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                        placeholder="Create a strong password"
                                    />
                                </div>

                                <div className="relative group">
                                    <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="password"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-semibold text-slate-700 placeholder:text-slate-300"
                                        value={formData.confirmPassword}
                                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                                        placeholder="Confirm your password"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400 mb-2 block">Location Setup</label>
                                <button
                                    type="button"
                                    onClick={getLocation}
                                    className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 font-bold transition-all ${
                                        formData.location 
                                        ? 'border-emerald-500 bg-emerald-50/50 text-emerald-600' 
                                        : 'border-slate-300 text-slate-400 hover:border-emerald-400 hover:text-emerald-600'
                                    }`}
                                    disabled={isLoadingLoc}
                                >
                                    {isLoadingLoc ? (
                                        <span className="animate-pulse">Detecting...</span>
                                    ) : formData.location ? (
                                        <><MapPin size={20} /> Location Captured!</>
                                    ) : (
                                        <><Navigation size={20} /> Detect My Current Location</>
                                    )}
                                </button>
                                <p className="text-[10px] text-slate-400 mt-2 text-center">
                                    {formData.location 
                                        ? "Great! We'll use this to connect you with nearby requests." 
                                        : "* Required to find nearby food/donations."}
                                </p>
                            </div>

                            <button 
                                type="submit" 
                                disabled={isSubmitting}
                                className="w-full py-4 bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold text-lg rounded-xl shadow-xl shadow-orange-500/30 hover:shadow-orange-500/50 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2 mt-2"
                            >
                                {isSubmitting ? 'Creating Account...' : 'Join the Movement'}
                            </button>

                            <div className="text-center text-sm text-slate-500 font-medium">
                                Already have an account? <Link to="/login" className="text-slate-900 font-bold hover:underline">Sign In</Link>
                            </div>
                        </form>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Register;
