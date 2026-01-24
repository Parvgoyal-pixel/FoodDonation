import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import communityImage from '../assets/images/community_share.png';
import { ArrowLeft, MapPin, Navigation } from 'lucide-react';

const Login = () => {
    const { login } = useData();
    const navigate = useNavigate();
    const [formData, setFormData] = useState({ email: '', password: '', role: 'donor' });
    const [error, setError] = useState('');
    const [userLocation, setUserLocation] = useState(null);
    const [isLocating, setIsLocating] = useState(false);

    // 3D Tilt Effect State
    const [tiltStyles, setTiltStyles] = useState({});

    const handleMouseMove = (e) => {
        const { clientX, clientY, currentTarget } = e;
        const { left, top, width, height } = currentTarget.getBoundingClientRect();

        const x = (clientX - left) / width;
        const y = (clientY - top) / height;

        const tiltX = (0.5 - y) * 20; // Max 10 deg tilt
        const tiltY = (x - 0.5) * 20;

        setTiltStyles({
            transform: `perspective(1000px) rotateX(${tiltX}deg) rotateY(${tiltY}deg) scale(1.02)`,
            transition: 'transform 0.1s ease-out'
        });
    };

    const handleMouseLeave = () => {
        setTiltStyles({
            transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)',
            transition: 'transform 0.5s ease-out'
        });
    };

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

    const handleSubmit = (e) => {
        e.preventDefault();
        const result = login(formData.email, formData.password);
        if (result.success) {
            if (result.role !== formData.role) {
                // For demo, we just warn but proceed or redirect based on actual role
                // In a real app we might block or handle differently
                console.warn(`Role mismatch: Selected ${formData.role} but user is ${result.role}`);
            }

            // In a real app, update the user's location on the backend here using 'userLocation'
            if (userLocation) {
                console.log("Updating login location:", userLocation);
                // updateLocation(result.user.id, userLocation); // Imaginary function
            }

            const rolePath = result.role === 'donor' ? '/donor-dashboard' :
                result.role === 'receiver' ? '/receiver-dashboard' :
                    '/volunteer-dashboard';
            navigate(rolePath);
        } else {
            setError(result.message);
        }
    };

    return (
        <div className="flex h-screen w-full bg-slate-50 overflow-hidden items-center justify-center">

            <div
                className="flex w-full max-w-5xl bg-white shadow-2xl rounded-[2rem] overflow-hidden"
                style={{ height: '85vh', ...tiltStyles }}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
            >
                {/* Left Side - Form Area */}
                <div className="w-full md:w-1/2 flex flex-col justify-center px-8 md:px-12 relative z-10 bg-white/95 backdrop-blur-sm">
                    <Link to="/" className="absolute top-8 left-8 text-muted hover:text-primary flex items-center gap-2 font-bold text-sm">
                        <ArrowLeft size={18} /> Back
                    </Link>

                    <div className="max-w-md w-full mx-auto">
                        <h1 className="text-4xl font-black mb-2 text-slate-800 tracking-tight">Welcome Back!</h1>
                        <p className="text-muted mb-8 font-medium">Your contribution changes lives.</p>

                        {error && <div className="bg-red-50 text-red-600 p-3 rounded-xl mb-6 text-sm border border-red-100 font-bold">{error}</div>}

                        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                            <div className="input-group">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Login As</label>
                                <div className="grid grid-cols-3 gap-2">
                                    {['donor', 'receiver', 'volunteer'].map((role) => (
                                        <button
                                            key={role}
                                            type="button"
                                            onClick={() => setFormData({ ...formData, role: role })}
                                            className={`py-2 text-[10px] font-black uppercase tracking-wider rounded-lg border-2 transition-all ${formData.role === role
                                                    ? 'border-orange-500 bg-orange-50 text-orange-600 scale-105 shadow-sm'
                                                    : 'border-slate-100 text-slate-400 hover:border-slate-200'
                                                }`}
                                        >
                                            {role}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="input-group">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email</label>
                                <input
                                    type="email"
                                    required
                                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all font-semibold"
                                    value={formData.email}
                                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                    placeholder="name@example.com"
                                />
                            </div>
                            <div className="input-group">
                                <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Password</label>
                                <input
                                    type="password"
                                    required
                                    className="w-full p-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-orange-500 transition-all font-semibold"
                                    value={formData.password}
                                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                    placeholder="••••••••"
                                />
                            </div>

                            <div className="flex items-center justify-between gap-4">
                                <div className="h-[1px] bg-slate-100 flex-1"></div>
                                <span className="text-[10px] uppercase font-bold text-slate-300">Quick Actions</span>
                                <div className="h-[1px] bg-slate-100 flex-1"></div>
                            </div>

                            <button
                                type="button"
                                onClick={handleLocateMe}
                                className={`w-full py-2 rounded-xl border border-dashed flex items-center justify-center gap-2 text-xs font-bold transition-all ${userLocation
                                        ? 'border-emerald-500 text-emerald-600 bg-emerald-50'
                                        : 'border-slate-300 text-slate-400 hover:text-primary hover:border-primary'
                                    }`}
                            >
                                {isLocating ? 'Locating...' : userLocation ? <><MapPin size={14} /> Location Verified</> : <><Navigation size={14} /> Update My Location</>}
                            </button>

                            <button type="submit" className="btn btn-primary w-full justify-center py-3 text-lg mt-2 shadow-xl shadow-orange-200 rounded-xl transform transition-transform hover:scale-[1.02]">
                                Enter Dashboard
                            </button>

                            <div className="text-center text-sm text-slate-400 mt-4 font-medium">
                                No account? <Link to="/register" className="text-primary font-bold hover:underline">Join Us</Link>
                            </div>
                        </form>
                    </div>
                </div>

                {/* Right Side - Image Area */}
                <div className="hidden md:block md:w-1/2 relative bg-slate-900">
                    <div className="absolute inset-0 bg-gradient-to-br from-orange-500/20 to-blue-600/20 z-10 mix-blend-overlay"></div>
                    <img
                        src={communityImage}
                        alt="Community Sharing"
                        className="w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute bottom-0 left-0 right-0 p-12 z-20 bg-gradient-to-t from-slate-900 via-slate-900/80 to-transparent text-white">
                        <h2 className="text-3xl font-black mb-4 leading-tight">"Hunger is not a problem. It is an obscenity."</h2>
                        <div className="flex items-center gap-4">
                            <div className="flex -space-x-2">
                                {[1, 2, 3].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-900"></div>)}
                            </div>
                            <p className="text-sm font-bold opacity-80">+2,400 Volunteers active now</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
