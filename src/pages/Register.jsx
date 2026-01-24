import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { MapPin, Navigation } from 'lucide-react';

const Register = () => {
    const { registerUser } = useData();
    const navigate = useNavigate();
    const [isLoadingLoc, setIsLoadingLoc] = useState(false);

    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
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
            setIsLoadingLoc(false);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        // If location not set, force set default or ask
        const finalData = {
            ...formData,
            location: formData.location || { lat: 28.6100, lng: 77.2050 }
        };

        registerUser(finalData);
        navigate(formData.role === 'donor' ? '/donor-dashboard' :
                 formData.role === 'receiver' ? '/receiver-dashboard' :
                 '/volunteer-dashboard');
    };

    return (
        <div className="container flex items-center justify-center p-4" style={{ minHeight: '80vh' }}>
            <div className="card shadow-2xl relative overflow-hidden bg-white" style={{ maxWidth: '450px', width: '100%', padding: '2.5rem', borderRadius: '2rem' }}>
                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-orange-400 to-red-500"></div>
                
                <h2 className="text-3xl font-black mb-2 text-center text-slate-800">Join the Mission</h2>
                <p className="text-center text-muted mb-8">Start your journey of kindness today.</p>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    {/* Role Selection */}
                    <div>
                        <label className="text-sm font-bold text-slate-700 mb-2 block">I want to join as a...</label>
                        <div className="flex gap-2 bg-slate-50 p-1.5 rounded-xl border border-slate-100">
                            {['donor', 'receiver', 'volunteer'].map(role => (
                                <button
                                    key={role}
                                    type="button"
                                    className={`flex-1 py-3 rounded-lg text-xs font-black uppercase tracking-wider transition-all ${
                                        formData.role === role 
                                        ? 'bg-white shadow-md text-primary scale-105' 
                                        : 'text-slate-400 hover:text-slate-600'
                                    }`}
                                    onClick={() => setFormData({ ...formData, role: role })}
                                >
                                    {role}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div className="input-group">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Full Name / Org Name</label>
                        <input
                            type="text"
                            required
                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 font-semibold"
                            value={formData.name}
                            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                            placeholder={formData.role === 'donor' ? "John Doe" : formData.role === 'receiver' ? "City Food Bank" : "Helping Hands"}
                        />
                    </div>

                    <div className="input-group">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-1">Email</label>
                        <input
                            type="email"
                            required
                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 font-semibold"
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
                            className="w-full p-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-orange-500 font-semibold"
                            value={formData.password}
                            onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            placeholder="••••••••"
                        />
                    </div>

                    <div className="input-group">
                        <label className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-2">Location Setup</label>
                        <button
                            type="button"
                            onClick={getLocation}
                            className={`w-full p-4 rounded-xl border-2 border-dashed flex items-center justify-center gap-2 font-bold transition-all ${
                                formData.location 
                                ? 'border-emerald-500 bg-emerald-50 text-emerald-600' 
                                : 'border-slate-300 text-slate-500 hover:border-primary hover:text-primary'
                            }`}
                            disabled={isLoadingLoc}
                        >
                            {isLoadingLoc ? (
                                <span className="animate-pulse">Detecting...</span>
                            ) : formData.location ? (
                                <><MapPin size={20} /> Location Captured! </>
                            ) : (
                                <><Navigation size={20} /> Detect My Current Location</>
                            )}
                        </button>
                        <p className="text-[10px] text-slate-400 mt-2 text-center">
                            {formData.role === 'receiver' 
                                ? "This exact location will be shown to donors on the map." 
                                : "We use this to find the nearest donation centers."}
                        </p>
                    </div>

                    <button type="submit" className="btn btn-primary w-full justify-center py-4 text-lg shadow-xl shadow-orange-200 mt-2 rounded-xl">
                        Create Account
                    </button>

                    <div className="text-center text-sm text-slate-500 mt-4 font-medium">
                        Already have an account? <Link to="/login" className="text-primary font-bold hover:underline">Login</Link>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Register;
