import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import communityImage from '../assets/images/community_share.png';
import { ArrowLeft, MapPin, Navigation, Mail, Lock } from 'lucide-react';
import { motion } from 'framer-motion';

const Login = () => {
    const { login } = useData();
    const { showToast } = useToast();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '', role: 'donor' });
    const [error, setError] = useState('');
    const [userLocation, setUserLocation] = useState(null);
    const [isLocating, setIsLocating] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    const handleLocateMe = () => {
        setIsLocating(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setUserLocation({
                    lat: position.coords.latitude,
                    lng: position.coords.longitude
                });
                setIsLocating(false);
            }, (err) => {
                console.error(err);
                alert("Could not access location. Please enable permissions.");
                setIsLocating(false);
            });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);
        setError('');
        
        try {
            const result = await login(formData.email, formData.password, formData.role);
            
            if (result.success) {
                showToast('Welcome back! Successfully logged in.', 'success');
                const targetRole = result.role || formData.role;
                const rolePath = targetRole === 'donor' ? '/donor-dashboard' :
                    targetRole === 'receiver' ? '/receiver-dashboard' :
                        '/volunteer-dashboard';
                navigate(rolePath);
            } else {
                showToast(result.message || 'Login failed', 'error');
                setError(result.message);
            }
        } catch (err) {
            showToast('An unexpected error occurred.', 'error');
            setError('An unexpected error occurred.');
            console.error(err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="flex min-h-screen w-full bg-slate-50 relative overflow-hidden items-center justify-center pt-28 pb-12 px-4">
            {/* Background Decorations */}
            <div className="absolute top-0 left-0 w-96 h-96 bg-orange-400/20 rounded-full blur-3xl -translate-y-1/2 -translate-x-1/2 z-0"></div>
            <div className="absolute bottom-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl translate-y-1/2 translate-x-1/2 z-0"></div>

            <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                className="flex flex-col md:flex-row w-full max-w-5xl bg-white/80 backdrop-blur-xl shadow-2xl rounded-[2.5rem] overflow-hidden min-h-[650px] relative z-10 border border-white/50"
            >
                {/* Left Side - Form Area */}
                <div className="w-full md:w-1/2 flex flex-col p-8 md:p-12 relative">
                    <div className="mb-8">
                        <Link to="/" className="text-slate-400 hover:text-emerald-600 flex items-center gap-2 font-bold text-sm transition-colors w-fit group">
                            <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Back to Home
                        </Link>
                    </div>

                    <div className="flex-1 flex flex-col justify-center max-w-md w-full mx-auto">
                        <motion.div
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.2 }}
                        >
                            <h1 className="text-4xl font-black mb-3 text-slate-800 tracking-tight">Welcome Back!</h1>
                            <p className="text-slate-500 mb-8 font-medium text-lg">Your contribution changes lives.</p>
                        </motion.div>

                        {error && (
                            <motion.div 
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: 'auto' }}
                                className="bg-red-50 text-red-600 p-4 rounded-xl mb-6 text-sm border border-red-100 font-bold flex items-center gap-2"
                            >
                                <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span> {error}
                            </motion.div>
                        )}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Login As</label>
                                <div className="grid grid-cols-3 gap-3">
                                    {['donor', 'receiver', 'volunteer'].map((role) => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role })}
                                            className={`py-3 text-[10px] sm:text-xs font-black uppercase tracking-wider rounded-xl border transition-all ${
                                                formData.role === role
                                                    ? 'border-transparent bg-gradient-to-r from-orange-500 to-pink-500 text-white shadow-lg shadow-orange-500/30 scale-105'
                                                    : 'border-slate-200 text-slate-400 hover:border-slate-300 hover:bg-slate-50'
                                            }`}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div className="relative group">
                                    <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-emerald-500 transition-colors" size={20} />
                                    <input
                                        type="email"
                                        required
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all font-semibold text-slate-700 placeholder:text-slate-300"
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        placeholder="name@example.com"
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
                                        placeholder="••••••••"
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleLocateMe}
                                className={`w-full py-3 rounded-xl border border-dashed flex items-center justify-center gap-2 text-xs font-bold transition-all ${
                                    userLocation
                                        ? 'border-emerald-500 text-emerald-600 bg-emerald-50/50'
                                        : 'border-slate-300 text-slate-400 hover:text-emerald-600 hover:border-emerald-400 hover:bg-emerald-50/30'
                                }`}
                            >
                                {isLocating ? (
                                    <span className="animate-pulse">Locating...</span>
                                ) : userLocation ? (
                                    <><MapPin size={16} /> Location Verified ({userLocation.lat.toFixed(2)}, {userLocation.lng.toFixed(2)})</>
                                ) : (
                                    <><Navigation size={16} /> Update My Location (Optional)</>
                                )}
                            </button>

                            <button 
                                type="submit" 
                                disabled={isLoading}
                                className="w-full py-4 bg-slate-900 text-white font-bold text-lg rounded-xl shadow-xl hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                            >
                                {isLoading ? (
                                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                                ) : (
                                    'Sign In'
                                )}
                            </button>

                            <div className="text-center text-sm text-slate-500 font-medium">
                                Don't have an account? <Link to="/register" className="text-emerald-600 font-bold hover:underline">Join the Mission</Link>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Side - Image Area */}
                <div className="hidden md:block md:w-1/2 relative bg-slate-900 overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/40 to-slate-900/60 z-10 mix-blend-multiply"></div>
                    <motion.img
                        initial={{ scale: 1.1 }}
                        animate={{ scale: 1 }}
                        transition={{ duration: 20, repeat: Infinity, repeatType: "reverse" }}
                        src={communityImage}
                        alt="Community Sharing"
                        className="w-full h-full object-cover opacity-90"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent z-20"></div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-12 z-30 text-white">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.4 }}
                        >
                            <div className="w-16 h-1 bg-emerald-500 mb-6 rounded-full"></div>
                            <h2 className="text-4xl font-black mb-6 leading-tight">"Hunger is not a problem. It is an obscenity."</h2>
                            <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/10 w-fit">
                                <div className="flex -space-x-4">
                                    {[1, 2, 3, 4].map(i => (
                                        <div key={i} className={`w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-xs font-bold overflow-hidden`}>
                                            <img src={`https://i.pravatar.cc/100?img=${10+i}`} alt="User" />
                                        </div>
                                    ))}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">+2,400 Volunteers</p>
                                    <p className="text-xs text-emerald-400">Active right now</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Login;
