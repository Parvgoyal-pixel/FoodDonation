import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { Package, Clock, CheckCircle, Truck, User, AlertTriangle, MapPin, TrendingUp } from 'lucide-react';
import MapComponent from '../components/MapComponent';
import { motion, AnimatePresence } from 'framer-motion';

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

const ReceiverDashboard = () => {
    const { currentUser, donations, updateDonationStatus, getMapMarkers, getReceiverStats } = useData();
    const [showMap, setShowMap] = useState(false);

    if (!currentUser) return <Navigate to="/login" />;

    if (currentUser?.role !== 'receiver') {
        return (
            <div className="container text-center py-20">
                <motion.div 
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="glass-card shadow-2xl p-12 inline-block rounded-[3rem] border border-red-100 bg-white"
                >
                    <div className="w-24 h-24 bg-red-50 rounded-full flex items-center justify-center mx-auto mb-6">
                        <AlertTriangle size={48} className="text-red-500 animate-pulse" />
                    </div>
                    <h2 className="text-3xl font-black mb-2 text-slate-800">Access Denied</h2>
                    <p className="text-slate-500 font-medium">Please switch to "Partner Agency" view from settings.</p>
                </motion.div>
            </div>
        );
    }

    const myDonations = donations.filter(d => d.receiverId === currentUser.id);
    const donorStats = getReceiverStats();
    const markers = getMapMarkers('receiver');

    const [processingId, setProcessingId] = useState(null);

    const handleStatusUpdate = async (id, status) => {
        setProcessingId(id);
        await updateDonationStatus(id, status);
        setProcessingId(null);
    };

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
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans text-slate-900">
            {/* Ambient Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-blue-100/40 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-60 -left-20 w-[400px] h-[400px] bg-indigo-100/40 rounded-full blur-[80px] pointer-events-none" />

            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                    style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
            />

            <motion.div 
                initial="hidden"
                animate="visible"
                variants={fadeInUp}
                className="container mx-auto px-4 pt-28 pb-12 relative z-10"
            >
                <header className="mb-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-6 relative">
                    <motion.div initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
                        <div className="flex items-center gap-2 mb-3 bg-white/80 backdrop-blur-sm px-4 py-1.5 rounded-full w-fit border border-slate-200 shadow-sm">
                            <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                            <span className="text-[10px] font-black uppercase tracking-widest text-blue-600">Partner Portal</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-black tracking-tight text-slate-900 mb-2">
                            Welcome, <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-600">{currentUser.name}</span>
                        </h1>
                        <p className="text-slate-500 font-medium text-lg">Monitoring your community's nourishment pipeline.</p>
                    </motion.div>

                    <motion.div 
                        initial={{ x: 20, opacity: 0 }} 
                        animate={{ x: 0, opacity: 1 }}
                        className="flex gap-4 w-full md:w-auto"
                    >
                        <button
                            onClick={() => setShowMap(!showMap)}
                            className="bg-white/80 backdrop-blur-sm px-6 py-4 rounded-2xl font-bold text-slate-700 shadow-lg shadow-slate-200/50 border border-slate-100 hover:bg-white hover:scale-105 transition-all flex items-center gap-2 group"
                        >
                            <MapPin size={20} className="text-blue-500 group-hover:rotate-12 transition-transform" />
                            {showMap ? 'Show List' : 'Locate Donors'}
                        </button>
                        
                        <div className="bg-gradient-to-br from-blue-500 to-indigo-600 px-8 py-4 flex flex-col items-center justify-center rounded-2xl shadow-lg shadow-blue-500/30 text-white min-w-[140px] relative overflow-hidden group">
                             <div className="absolute top-0 right-0 w-16 h-16 bg-white/10 rounded-full blur-xl -translate-y-1/2 translate-x-1/2 group-hover:scale-110 transition-transform" />
                            <div className="text-3xl font-black relative z-10">{myDonations.length}</div>
                            <div className="text-[10px] font-black uppercase tracking-widest opacity-80 relative z-10">Active Pledges</div>
                        </div>
                    </motion.div>
                </header>

                {showMap ? (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.98 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="glass-card bg-white/60 backdrop-blur-xl border border-white/40 p-1 shadow-2xl relative mb-10 overflow-hidden h-[700px] rounded-[3rem]"
                    >
                        <div className="absolute top-8 left-8 z-[1000] pointer-events-none">
                            <div className="bg-white/95 backdrop-blur-md px-6 py-3 rounded-2xl shadow-xl border border-slate-100 flex items-center gap-3 pointer-events-auto">
                                <span className="relative flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-blue-500"></span>
                                </span>
                                <span className="font-bold text-slate-700 text-sm">
                                    {markers.length} Source Points Nearby
                                </span>
                            </div>
                        </div>
                        <div className="w-full h-full rounded-[2.8rem] overflow-hidden">
                            <MapComponent
                                markers={markers}
                                userLocation={currentUser.location}
                            />
                        </div>
                    </motion.div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

                        {/* Incoming Donations List */}
                        <motion.div 
                            variants={staggerContainer}
                            initial="hidden"
                            animate="visible"
                            className="lg:col-span-2 flex flex-col gap-6"
                        >
                            <div className="flex items-center justify-between mb-2">
                                <h2 className="text-2xl font-black flex items-center gap-2 text-slate-800 tracking-tight">
                                    <div className="p-2 bg-blue-100/50 rounded-xl text-blue-600">
                                        <Package size={24} />
                                    </div>
                                    Recent Activity
                                </h2>
                            </div>

                            {myDonations.length === 0 ? (
                                <motion.div 
                                    variants={fadeInUp}
                                    className="border-2 border-dashed border-slate-200 bg-slate-50/50 rounded-[2.5rem] flex flex-col items-center justify-center py-24 text-center group hover:bg-slate-50 transition-colors"
                                >
                                    <div className="p-6 rounded-full bg-white shadow-sm mb-6 group-hover:scale-110 transition-transform duration-300">
                                        <Package size={48} className="text-slate-300" />
                                    </div>
                                    <h3 className="text-xl font-bold text-slate-400 mb-2">It's quiet here</h3>
                                    <p className="text-slate-400 font-medium">No active donations. <br /> Check back later or update your needs.</p>
                                </motion.div>
                            ) : (
                                <div className="flex flex-col gap-5">
                                    <AnimatePresence>
                                        {myDonations.map(donation => {
                                            const style = getStatusStyle(donation.status);
                                            return (
                                                <motion.div 
                                                    layout
                                                    variants={fadeInUp}
                                                    exit={{ opacity: 0, x: -20 }}
                                                    key={donation.id} 
                                                    className="bg-white rounded-[2rem] shadow-sm hover:shadow-xl shadow-slate-200/50 transition-all p-6 md:p-8 flex flex-col md:flex-row justify-between items-start md:items-center border border-slate-100 group relative overflow-hidden"
                                                >
                                                    <div className={`absolute left-0 top-0 bottom-0 w-2 ${style.bg.replace('bg-', 'bg-').replace('-50', '-500')}`} />
                                                    
                                                    <div className="flex gap-6 items-center w-full md:w-auto">
                                                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${style.bg} ${style.text} transition-transform group-hover:scale-105 shadow-inner shrink-0`}>
                                                            <Package size={32} />
                                                        </div>
                                                        <div>
                                                            <h3 className="font-black text-xl text-slate-800 mb-1.5">{donation.items}</h3>
                                                            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
                                                                <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-wider">
                                                                    <User size={14} className="text-slate-400" /> {donation.donorName}
                                                                </div>
                                                                <div className="flex items-center gap-2 text-slate-500 font-bold text-xs uppercase tracking-wider">
                                                                    <Clock size={14} className="text-slate-400" /> {donation.date}
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>

                                                    <div className="mt-6 md:mt-0 flex flex-col md:flex-row items-start md:items-center gap-4 w-full md:w-auto pl-[5.5rem] md:pl-0">
                                                        <div className={`px-4 py-2 rounded-xl ${style.bg} ${style.text} border ${style.border} text-[10px] font-black uppercase tracking-widest flex items-center gap-2`}>
                                                            <div className={`w-2 h-2 rounded-full ${style.dot} animate-pulse`}></div>
                                                            {donation.status}
                                                        </div>

                                                        <div className="flex gap-2 w-full md:w-auto">
                                                            {donation.status === 'Pending' && (
                                                                <button
                                                                    className="flex-1 md:flex-none px-6 py-2.5 bg-blue-600 text-white font-bold rounded-xl shadow-lg shadow-blue-500/30 hover:bg-blue-700 hover:scale-105 transition-all text-sm disabled:opacity-70 disabled:hover:scale-100"
                                                                    onClick={() => handleStatusUpdate(donation.id, 'Accepted')}
                                                                    disabled={processingId === donation.id}
                                                                >
                                                                    {processingId === donation.id ? 'Accepting...' : 'Accept'}
                                                                </button>
                                                            )}

                                                            {donation.status === 'Accepted' && (
                                                                <button
                                                                    className="flex-1 md:flex-none px-6 py-2.5 bg-indigo-600 text-white font-bold rounded-xl shadow-lg shadow-indigo-500/30 hover:bg-indigo-700 hover:scale-105 transition-all text-sm flex items-center justify-center gap-2 disabled:opacity-70 disabled:hover:scale-100"
                                                                    onClick={() => handleStatusUpdate(donation.id, 'In Transit')}
                                                                    disabled={processingId === donation.id}
                                                                >
                                                                    {processingId === donation.id ? (
                                                                        'Updating...'
                                                                    ) : (
                                                                        <><Truck size={16} /> Pickup Ready</>
                                                                    )}
                                                                </button>
                                                            )}

                                                            {donation.status === 'In Transit' && (
                                                                <button
                                                                    className="flex-1 md:flex-none px-6 py-2.5 bg-emerald-600 text-white font-bold rounded-xl shadow-lg shadow-emerald-500/30 hover:bg-emerald-700 hover:scale-105 transition-all text-sm disabled:opacity-70 disabled:hover:scale-100"
                                                                    onClick={() => handleStatusUpdate(donation.id, 'Delivered')}
                                                                    disabled={processingId === donation.id}
                                                                >
                                                                    {processingId === donation.id ? 'Verifying...' : 'Verify Delivery'}
                                                                </button>
                                                            )}

                                                            {donation.status === 'Delivered' && (
                                                                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 shadow-sm">
                                                                    <CheckCircle size={20} />
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            );
                                        })}
                                    </AnimatePresence>
                                </div>
                            )}
                        </motion.div>

                        {/* Stats Side Panel */}
                        <motion.div 
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.3 }}
                            className="flex flex-col gap-6"
                        >
                            <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-slate-900/20 relative overflow-hidden group">
                                <div className="absolute top-0 right-0 w-48 h-48 bg-blue-500/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 group-hover:bg-blue-500/30 transition-colors duration-500"></div>
                                <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/20 rounded-full blur-2xl translate-y-1/2 -translate-x-1/2"></div>
                                
                                <h3 className="font-black text-xl mb-6 flex items-center gap-3 relative z-10">
                                    <div className="p-2 bg-white/10 rounded-lg backdrop-blur-sm">
                                        <TrendingUp size={20} className="text-blue-400" />
                                    </div>
                                    Contribution Stats
                                </h3>
                                <div className="flex flex-col gap-3 relative z-10">
                                    {donorStats.length > 0 ? (
                                        donorStats.map((stat, idx) => (
                                            <div key={idx} className="bg-white/5 backdrop-blur-md p-4 rounded-2xl flex flex-col gap-1 border border-white/5 hover:bg-white/10 transition-colors">
                                                <div className="flex justify-between items-center">
                                                    <span className="text-sm font-bold text-slate-200">{stat.name}</span>
                                                    <span className="text-[10px] bg-blue-600 px-2.5 py-1 rounded-full font-black shadow-lg shadow-blue-600/20">{stat.totalQuantity} KG</span>
                                                </div>
                                                <div className="text-[10px] text-slate-400 font-medium truncate">
                                                    {stat.items.join(', ')}
                                                </div>
                                            </div>
                                        ))
                                    ) : (
                                        <div className="text-slate-500 text-sm italic py-8 text-center bg-white/5 rounded-2xl border border-dashed border-white/10">
                                            No recent data available.
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="p-8 bg-blue-50 rounded-[2.5rem] border border-blue-100 flex flex-col items-center text-center relative overflow-hidden">
                                 <div className="absolute top-0 right-0 w-24 h-24 bg-blue-100 rounded-full blur-xl -mr-8 -mt-8 opacity-60"></div>
                                 <h4 className="text-blue-900 font-black uppercase tracking-widest text-xs mb-3 z-10">System Status</h4>
                                 <div className="flex items-center gap-2 text-sm font-bold text-blue-700 bg-white px-4 py-2 rounded-full shadow-sm z-10">
                                    <span className="relative flex h-2 w-2">
                                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                                    </span>
                                    All Systems Operational
                                 </div>
                            </div>
                        </motion.div>

                    </div>
                )}
            </motion.div>
        </div>
    );
};

export default ReceiverDashboard;
