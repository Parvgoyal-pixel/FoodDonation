import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import MapComponent from '../components/MapComponent';
import MotivationCard from '../components/MotivationCard';
import { Package, X, CheckCircle, TrendingUp, Navigation, MapPin, User, Heart } from 'lucide-react';

const DonorDashboard = () => {
    const { getMapMarkers, currentUser, getDonorStats, addDonation } = useData();
    const [selectedReceiver, setSelectedReceiver] = useState(null);
    const [showMap, setShowMap] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({ items: [], quantity: '', foodType: 'Food' });

    if (!currentUser) return <Navigate to="/login" />;

    const stats = getDonorStats();
    const markers = getMapMarkers('donor');

    const handleMarkerClick = (marker) => {
        setSelectedReceiver(marker);
        setShowSuccess(false);
        setFormData({ items: [], quantity: '', foodType: 'Food' });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!selectedReceiver) return;

        const amount = parseInt(formData.quantity) || 1;

        addDonation({
            receiverId: selectedReceiver.id,
            receiverName: selectedReceiver.name,
            items: `${formData.foodType} - ${amount} units`,
            kg: amount,
            peopleHelped: amount * 4,
            category: formData.foodType
        });

        setShowSuccess(true);
        setTimeout(() => {
            setSelectedReceiver(null);
            setShowSuccess(false);
        }, 2000);
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', minHeight: 'calc(100vh - 80px)' }}>
            <div className="flex flex-col lg:flex-row gap-lg">

                {/* Left Sidebar - Profile & Stats */}
                <div className="flex flex-col gap-md" style={{ flex: '1', maxWidth: '400px' }}>

                    <div className="card border-none shadow-lg overflow-hidden p-0 bg-white">
                        <div style={{ height: '80px', background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-secondary) 100%)' }}></div>
                        <div className="px-6 pb-6" style={{ marginTop: '-40px' }}>
                            <div className="flex flex-col items-center text-center">
                                <div className="w-20 h-20 rounded-2xl bg-white shadow-md flex items-center justify-center mb-3">
                                    <User size={40} className="text-primary" />
                                </div>
                                <h1 style={{ fontSize: '1.5rem', fontWeight: '900', letterSpacing: '-0.5px' }}>
                                    {currentUser.name}
                                </h1>
                                <p className="text-muted text-sm font-medium uppercase tracking-wider">Altruistic Donor</p>
                            </div>

                            <div className="grid grid-cols-2 gap-4 mt-8">
                                <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-100/50 flex flex-col items-center">
                                    <TrendingUp size={20} className="text-emerald-500 mb-2" />
                                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-primary-dark)' }}>{stats.totalFood}</div>
                                    <div className="text-[10px] font-black text-emerald-700 uppercase tracking-widest text-center">Food Donated (KG)</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-blue-50 border border-blue-100/50 flex flex-col items-center">
                                    <Heart size={20} className="text-blue-500 mb-2" />
                                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: 'var(--color-secondary-dark)' }}>{stats.totalPeople}</div>
                                    <div className="text-[10px] font-black text-blue-700 uppercase tracking-widest text-center">Hunger Prevented</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-orange-50 border border-orange-100/50 flex flex-col items-center">
                                    <Package size={20} className="text-orange-500 mb-2" />
                                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#9a3412' }}>{stats.wasteAvoided}</div>
                                    <div className="text-[10px] font-black text-orange-700 uppercase tracking-widest text-center">Waste Avoided (KG)</div>
                                </div>
                                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-100/50 flex flex-col items-center">
                                    <TrendingUp size={20} className="text-purple-500 mb-2" />
                                    <div style={{ fontSize: '1.5rem', fontWeight: '900', color: '#581c87' }}>{stats.envImpact}</div>
                                    <div className="text-[10px] font-black text-purple-700 uppercase tracking-widest text-center">Env. Damage Avoided (KG CO2)</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <MotivationCard />
                </div>

                {/* Main Content Area */}
                <div style={{ flex: '2.5' }}>
                    {!showMap ? (
                        <div className="card h-full flex flex-col items-center justify-center text-center p-12 bg-white border-none shadow-xl relative overflow-hidden"
                            style={{ minHeight: '600px', borderRadius: '2rem' }}>
                            {/* Decorative elements */}
                            <div style={{ position: 'absolute', top: '-10%', right: '-5%', width: '300px', height: '300px', background: 'rgba(16, 185, 129, 0.05)', filter: 'blur(80px)', borderRadius: '50%' }}></div>

                            <div className="bg-emerald-50 p-8 rounded-3xl shadow-glow-orange mb-8 animate-float">
                                <MapPin size={64} className="text-primary" />
                            </div>

                            <h2 className="text-3xl font-black mb-4 text-slate-800 tracking-tight">Ready to make an impact?</h2>
                            <p className="text-muted mb-10 max-w-md text-lg font-medium leading-relaxed">
                                Join thousands of heroes. Locate verified food banks and shelters near you to pledge your surplus food.
                            </p>

                            <button
                                onClick={() => setShowMap(true)}
                                className="btn btn-primary px-10 py-5 text-xl shadow-lg hover-glow-orange flex items-center gap-4 group"
                                style={{
                                    borderRadius: '20px',
                                    background: 'linear-gradient(135deg, var(--color-primary) 0%, var(--color-primary-dark) 100%)',
                                    transform: 'scale(1)',
                                    transition: 'all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)'
                                }}
                            >
                                <Navigation size={28} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                                Open Interactive Map
                            </button>
                        </div>
                    ) : (
                        <div className="card border-none p-0 shadow-2xl relative bg-white"
                            style={{ height: '700px', borderRadius: '2rem', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', right: '1.5rem', zIndex: 999, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <div className="glass-effect px-5 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3">
                                    <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
                                    <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                                        {markers.length} Verified Agencies Nearby
                                    </span>
                                </div>
                                <button
                                    onClick={() => setShowMap(false)}
                                    className="bg-white text-slate-400 hover:text-red-500 shadow-xl p-3 rounded-2xl transition-all hover:rotate-90 flex items-center justify-center border border-slate-100"
                                >
                                    <X size={24} />
                                </button>
                            </div>
                            <MapComponent
                                markers={markers}
                                userLocation={currentUser.location}
                                onMarkerClick={handleMarkerClick}
                            />
                        </div>
                    )}
                </div>
            </div>

            {/* Redesigned Donation Modal */}
            {selectedReceiver && (
                <div style={{
                    position: 'fixed',
                    top: 0, left: 0, right: 0, bottom: 0,
                    background: 'rgba(15, 23, 42, 0.4)',
                    backdropFilter: 'blur(8px)',
                    zIndex: 2000,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '1rem'
                }}>
                    <div className="card border-none shadow-2xl animate-float"
                        style={{
                            width: '100%',
                            maxWidth: '550px',
                            position: 'relative',
                            borderRadius: '2.5rem',
                            padding: '2.5rem',
                            background: 'white'
                        }}>
                        <button
                            onClick={() => setSelectedReceiver(null)}
                            className="bg-slate-50 text-slate-400 hover:text-red-500 p-2 rounded-xl absolute top-6 right-6 transition-colors"
                        >
                            <X size={24} />
                        </button>

                        {!showSuccess ? (
                            <>
                                <div className="flex items-center gap-4 mb-6">
                                    <div className="w-14 h-14 rounded-2xl bg-emerald-50 flex items-center justify-center text-primary">
                                        <Heart size={30} />
                                    </div>
                                    <div>
                                        <h2 style={{ fontSize: '1.75rem', fontWeight: '900', letterSpacing: '-0.5px' }}>Pledge Donation</h2>
                                        <p className="text-muted text-sm font-medium">To: <span className="text-primary font-bold">{selectedReceiver.name}</span></p>
                                    </div>
                                </div>

                                <div className="bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100 mb-8">
                                    <p className="text-xs font-black text-emerald-700 uppercase tracking-widest mb-1">Current Needs</p>
                                    <p className="text-emerald-800 font-bold">{selectedReceiver.need}</p>
                                </div>

                                <form onSubmit={handleSubmit} className="flex flex-col gap-lg">
                                    <div className="input-group">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-2">I want to donate...</label>
                                        <select
                                            style={{ padding: '1rem', borderRadius: '14px', border: '2px solid #f1f5f9', fontWeight: '600' }}
                                            value={formData.foodType}
                                            onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                                        >
                                            <option value="Food">Food (Cooked/Raw)</option>
                                            <option value="Packed item">Packed item</option>
                                            <option value="Daily essential needs">Daily essential needs</option>
                                        </select>
                                    </div>

                                    <div className="input-group">
                                        <label className="text-xs font-black uppercase tracking-widest text-slate-500 mb-1">Quantity (KG/Units)</label>
                                        <input
                                            style={{ padding: '1rem', borderRadius: '14px', border: '2px solid #f1f5f9', fontWeight: 'bold', fontSize: '1.1rem' }}
                                            type="number"
                                            min="1"
                                            value={formData.quantity}
                                            onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                            placeholder="E.g. 10"
                                            required
                                        />
                                    </div>

                                    <button type="submit" className="btn btn-primary w-full shadow-lg"
                                        style={{ padding: '1.25rem', fontSize: '1.1rem', borderRadius: '16px', marginTop: '1rem' }}>
                                        Confirm & Notify Agency
                                    </button>
                                </form>
                            </>
                        ) : (
                            <div className="flex flex-col items-center text-center gap-6 py-10">
                                <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-primary animate-pulse">
                                    <CheckCircle size={64} />
                                </div>
                                <div>
                                    <h2 style={{ fontSize: '2rem', fontWeight: '900', color: 'var(--color-primary-dark)' }}>Hero Status!</h2>
                                    <p className="text-slate-500 text-lg font-medium mt-2">
                                        Your pledge has been sent. <br /> Together, we're feeding hope.
                                    </p>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default DonorDashboard;
