import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Package, Clock, CheckCircle, Truck, User, AlertTriangle, MapPin, Navigation, TrendingUp, X } from 'lucide-react';
import MapComponent from '../components/MapComponent';

const ReceiverDashboard = () => {
    const { currentUser, donations, updateDonationStatus, getMapMarkers, getReceiverStats } = useData();
    const [showMap, setShowMap] = useState(false);

    if (!currentUser) return <Navigate to="/login" />;

    if (currentUser?.role !== 'receiver') {
        return (
            <div className="container text-center py-12">
                <div className="glass-card shadow-xl p-12 inline-block rounded-3xl">
                    <AlertTriangle size={64} className="text-red-500 mb-6 mx-auto animate-pulse" />
                    <h2 className="text-2xl font-black mb-2">Access Denied</h2>
                    <p className="text-muted font-medium">Please switch to "Partner Agency" view from settings.</p>
                </div>
            </div>
        );
    }

    const myDonations = donations.filter(d => d.receiverId === currentUser.id);
    const donorStats = getReceiverStats();
    const markers = getMapMarkers('receiver');

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Pending': return { bg: 'bg-amber-50', text: 'text-amber-700', border: 'border-amber-100', dot: 'bg-amber-500' };
            case 'Accepted': return { bg: 'bg-blue-50', text: 'text-blue-700', border: 'border-blue-100', dot: 'bg-blue-500' };
            case 'In Transit': return { bg: 'bg-purple-50', text: 'text-purple-700', border: 'border-purple-100', dot: 'bg-purple-500' };
            case 'Delivered': return { bg: 'bg-emerald-50', text: 'text-emerald-700', border: 'border-emerald-100', dot: 'bg-emerald-500' };
            default: return { bg: 'bg-slate-50', text: 'text-slate-700', border: 'border-slate-100', dot: 'bg-slate-500' };
        }
    };

    return (
        <div className="container" style={{ padding: '2rem 1rem', minHeight: 'calc(100vh - 80px)' }}>
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
                <div>
                    <div className="flex items-center gap-sm mb-2">
                        <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-primary">Partner Portal</span>
                    </div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: '900', letterSpacing: '-1px' }}>
                        Welcome, <span className="text-gradient-orange">{currentUser.name}</span>
                    </h1>
                    <p className="text-muted font-medium">Monitoring your community's nourishment pipeline.</p>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                    <button
                        onClick={() => setShowMap(!showMap)}
                        className="btn btn-secondary flex items-center gap-2"
                    >
                        <MapPin size={18} /> {showMap ? 'Show List' : 'Locate Donors'}
                    </button>
                    <div className="glass-card px-6 py-4 flex flex-col items-center bg-white shadow-lg border-none">
                        <div className="text-3xl font-black text-slate-800">{myDonations.length}</div>
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Total Pledges</div>
                    </div>
                </div>
            </header>

            {showMap ? (
                <div className="card border-none p-0 shadow-2xl relative bg-white mb-10"
                    style={{ height: '600px', borderRadius: '2rem', overflow: 'hidden' }}>
                    <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 999 }}>
                        <div className="glass-effect px-5 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3">
                            <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
                            <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                                {markers.length} Donors & Volunteers Nearby
                            </span>
                        </div>
                    </div>
                    <MapComponent
                        markers={markers}
                        userLocation={currentUser.location}
                    />
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-lg">

                    {/* Incoming Donations List */}
                    <div className="lg:col-span-2 flex flex-col gap-md">
                        <div className="flex items-center justify-between mb-2">
                            <h2 className="text-xl font-black flex items-center gap-sm text-slate-800">
                                <Package className="text-primary" /> Recent Activity
                            </h2>
                        </div>

                        {myDonations.length === 0 ? (
                            <div className="card border-dashed border-2 bg-slate-50/50 flex flex-col items-center justify-center py-20 text-center">
                                <div className="p-6 rounded-full bg-white shadow-sm mb-4">
                                    <Package size={40} className="text-slate-300" />
                                </div>
                                <p className="text-slate-400 font-bold">No active donations. <br /> Check back later or update your needs.</p>
                            </div>
                        ) : (
                            <div className="flex flex-col gap-4">
                                {myDonations.map(donation => {
                                    const style = getStatusStyle(donation.status);
                                    return (
                                        <div key={donation.id} className="card border-none shadow-md hover:shadow-xl transition-all p-6 flex flex-col md:flex-row justify-between items-start md:items-center bg-white group">
                                            <div className="flex gap-lg items-center">
                                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${style.bg} ${style.text} transition-all group-hover:scale-110`}>
                                                    <Package size={28} />
                                                </div>
                                                <div>
                                                    <h3 className="font-black text-xl text-slate-800 mb-1">{donation.items}</h3>
                                                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
                                                        <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs uppercase tracking-wider">
                                                            <User size={14} /> {donation.donorName}
                                                        </div>
                                                        <div className="flex items-center gap-1.5 text-slate-400 font-bold text-xs uppercase tracking-wider">
                                                            <Clock size={14} /> {donation.date}
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                            <div className="mt-4 md:mt-0 flex items-center gap-md w-full md:w-auto">
                                                <div className={`px-4 py-2 rounded-xl ${style.bg} ${style.text} border ${style.border} text-[10px] font-black uppercase tracking-widest flex items-center gap-2`}>
                                                    <div className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`}></div>
                                                    {donation.status}
                                                </div>

                                                <div className="ml-auto md:ml-0">
                                                    {donation.status === 'Pending' && (
                                                        <button
                                                            className="btn btn-sm btn-primary px-6 py-2 rounded-xl shadow-md"
                                                            onClick={() => updateDonationStatus(donation.id, 'Accepted')}
                                                        >
                                                            Accept
                                                        </button>
                                                    )}

                                                    {donation.status === 'Accepted' && (
                                                        <button
                                                            className="btn btn-sm btn-secondary px-6 py-2 rounded-xl shadow-md"
                                                            onClick={() => updateDonationStatus(donation.id, 'In Transit')}
                                                        >
                                                            Pickup Ready
                                                        </button>
                                                    )}

                                                    {donation.status === 'In Transit' && (
                                                        <button
                                                            className="btn btn-sm btn-primary px-6 py-2 rounded-xl shadow-md bg-emerald-500 hover:bg-emerald-600"
                                                            onClick={() => updateDonationStatus(donation.id, 'Delivered')}
                                                        >
                                                            Verify Delivery
                                                        </button>
                                                    )}

                                                    {donation.status === 'Delivered' && (
                                                        <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600">
                                                            <CheckCircle size={20} />
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Stats Side Panel */}
                    <div className="flex flex-col gap-md">
                        <div className="card border-none shadow-xl bg-premium-dark text-white p-8 rounded-[2.5rem]">
                            <h3 className="font-black text-xl mb-6 flex items-center gap-sm">
                                <TrendingUp size={24} className="text-orange-400" />
                                Contribution Stats
                            </h3>
                            <div className="flex flex-col gap-4">
                                {donorStats.length > 0 ? (
                                    donorStats.map((stat, idx) => (
                                        <div key={idx} className="glass-card p-4 flex flex-col gap-2">
                                            <div className="flex justify-between items-center">
                                                <span className="text-sm font-bold text-slate-200">{stat.name}</span>
                                                <span className="text-xs bg-orange-500 px-2 py-0.5 rounded-full font-black">{stat.totalQuantity} KG</span>
                                            </div>
                                            <div className="text-[10px] text-slate-400 italic">
                                                Items: {stat.items.join(', ')}
                                            </div>
                                        </div>
                                    ))
                                ) : (
                                    <div className="text-slate-400 text-sm italic py-4">
                                        No contribution data yet.
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                </div>
            )}
        </div>
    );
};

export default ReceiverDashboard;
