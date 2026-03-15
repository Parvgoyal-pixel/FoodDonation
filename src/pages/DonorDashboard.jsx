import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';
import MapComponent from '../components/MapComponent';
import MotivationCard from '../components/MotivationCard';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, X, CheckCircle, TrendingUp, Navigation, MapPin, User, Heart, Leaf, Award } from 'lucide-react';

const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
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

const DonorDashboard = () => {
    const { getMapMarkers, currentUser, getDonorStats, addDonation } = useData();
    const { showToast } = useToast();
    const [selectedReceiver, setSelectedReceiver] = useState(null);
    const [showMap, setShowMap] = useState(false);
    const [showSuccess, setShowSuccess] = useState(false);
    const [formData, setFormData] = useState({ items: [], quantity: '', foodType: 'Food' });
    const [isSubmitting, setIsSubmitting] = useState(false);

    if (!currentUser) return <Navigate to="/login" />;

    const stats = getDonorStats();
    const markers = getMapMarkers('donor');

    const handleMarkerClick = (marker) => {
        setSelectedReceiver(marker);
        setShowSuccess(false);
        setFormData({ items: [], quantity: '', foodType: 'Food' });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedReceiver) return;

        setIsSubmitting(true);
        const amount = parseInt(formData.quantity) || 1;

        const success = await addDonation({
            receiverId: selectedReceiver.id,
            receiverName: selectedReceiver.name,
            items: `${formData.foodType} - ${amount} units`,
            kg: amount,
            peopleHelped: amount * 4,
            category: formData.foodType
        });

        setIsSubmitting(false);

        if (success) {
            setShowSuccess(true);
            showToast('Donation pledge successful! Thank you.', 'success');
            setTimeout(() => {
                setSelectedReceiver(null);
                setShowSuccess(false);
            }, 2500);
        } else {
            showToast('Failed to submit pledge. Please try again.', 'error');
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 relative overflow-hidden font-sans text-slate-900">
            {/* Ambient Background Elements */}
            <div className="absolute top-0 left-0 w-full h-[600px] bg-gradient-to-b from-blue-50/50 to-transparent pointer-events-none" />
            <div className="absolute -top-40 -right-40 w-[600px] h-[600px] bg-emerald-100/40 rounded-full blur-[100px] pointer-events-none" />
            <div className="absolute top-60 -left-20 w-[400px] h-[400px] bg-blue-100/40 rounded-full blur-[80px] pointer-events-none" />

            <div className="container mx-auto px-4 pt-28 pb-12 relative z-10">
                <motion.div 
                    initial="hidden"
                    animate="visible"
                    variants={staggerContainer}
                    className="flex flex-col lg:flex-row gap-8 items-start"
                >

                    {/* Left Sidebar - Profile & Stats */}
                    <motion.div 
                        variants={fadeInUp}
                        className="w-full lg:w-[380px] flex flex-col gap-6 shrink-0 lg:sticky lg:top-36 h-fit"
                    >
                        {/* Profile Card */}
                        <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/50 border border-slate-100 relative group transition-all hover:shadow-2xl hover:shadow-slate-200/60 mt-12 pt-0">
                            {/* Sophisticated Header - Soft Gradient */}
                            <div className="absolute top-0 left-0 w-full h-32 bg-slate-50 border-b border-slate-100 rounded-t-[2.5rem]" />
                            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
                            
                            <div className="relative px-8 pb-10 flex flex-col items-center text-center">
                                {/* Improved Avatar - Overlapping Header */}
                                <div className="w-28 h-28 rounded-[2rem] bg-white p-2 shadow-xl shadow-slate-200/60 mb-6 relative -mt-14 z-10">
                                    <div className="w-full h-full bg-slate-50 rounded-[1.6rem] flex items-center justify-center overflow-hidden border border-slate-100 text-slate-300 group-hover:scale-105 transition-transform duration-500">
                                        <User size={40} className="text-slate-300" />
                                    </div>
                                    <div className="absolute bottom-2 right-2 w-6 h-6 bg-emerald-500 rounded-full border-4 border-white" />
                                </div>
                                
                                <h1 className="text-2xl font-black text-slate-800 mb-2 tracking-tight">{currentUser.name}</h1>
                                <span className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold uppercase tracking-wider border border-emerald-100/50 mb-8">
                                    <Award size={12} /> Altruistic Donor
                                </span>

                                <div className="grid grid-cols-2 gap-4 w-full">
                                    <StatBox 
                                        icon={TrendingUp} label="Food Donated" 
                                        value={`${stats.totalFood}kg`} 
                                        color="text-emerald-600" bg="bg-emerald-50" border="border-emerald-100" 
                                    />
                                    <StatBox 
                                        icon={Heart} label="Lives Impacted" 
                                        value={stats.totalPeople} 
                                        color="text-rose-600" bg="bg-rose-50" border="border-rose-100" 
                                    />
                                    <StatBox 
                                        icon={Package} label="Waste Saved" 
                                        value={`${stats.wasteAvoided}kg`} 
                                        color="text-amber-600" bg="bg-amber-50" border="border-amber-100" 
                                    />
                                    <StatBox 
                                        icon={Leaf} label="CO2 Reduced" 
                                        value={`${stats.envImpact}kg`} 
                                        color="text-teal-600" bg="bg-teal-50" border="border-teal-100" 
                                    />
                                </div>
                            </div>
                        </div>

                        <MotivationCard />
                    </motion.div>

                    {/* Main Content Area */}
                    <div className="flex-1 w-full">
                        <AnimatePresence mode="wait">
                            {!showMap ? (
                                <motion.div 
                                    key="welcome"
                                    variants={fadeInUp}
                                    className="bg-white rounded-[3rem] p-8 lg:p-12 shadow-2xl shadow-slate-200/50 border border-slate-100 relative overflow-hidden min-h-[600px] flex flex-col items-center justify-center text-center"
                                >
                                    {/* Subtle Grid Pattern */}
                                    <div className="absolute inset-0 opacity-[0.03]" 
                                         style={{ backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '32px 32px' }} 
                                    />
                                    {/* Decorative Blobs inside card */}
                                    <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-b from-emerald-50 to-transparent rounded-bl-full opacity-60 pointer-events-none" />
                                    <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-t from-blue-50 to-transparent rounded-tr-full opacity-60 pointer-events-none" />

                                    <motion.div 
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        animate={{ scale: 1, opacity: 1 }}
                                        transition={{ delay: 0.2, type: "spring" }}
                                        className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-teal-50 rounded-3xl flex items-center justify-center mb-10 shadow-lg shadow-emerald-100/50"
                                    >
                                        <MapPin size={40} className="text-emerald-600" />
                                    </motion.div>

                                    <h2 className="text-4xl md:text-5xl font-black text-slate-900 mb-6 tracking-tight leading-tight relative z-10">
                                        Turn Surplus into <br />
                                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-600 to-teal-500">Smiles & Sustenance</span>
                                    </h2>
                                    
                                    <p className="text-slate-500 text-lg md:text-xl font-medium max-w-2xl mb-12 leading-relaxed relative z-10">
                                        Your excess food can be someone's next meal. Connect with verified shelters, food banks, and NGOs nearby instantly.
                                    </p>

                                    <motion.button
                                        whileHover={{ scale: 1.05, boxShadow: "0 20px 40px -10px rgba(16, 185, 129, 0.4)" }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => setShowMap(true)}
                                        className="group relative px-10 py-5 bg-slate-900 text-white rounded-2xl text-xl font-bold shadow-2xl shadow-slate-900/20 overflow-hidden"
                                    >
                                        <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 to-teal-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                                        <span className="relative flex items-center gap-3 z-10">
                                            <Navigation size={22} className="group-hover:rotate-45 transition-transform duration-300" />
                                            Find Nearby Agencies
                                        </span>
                                    </motion.button>
                                </motion.div>
                            ) : (
                                <motion.div 
                                    key="map"
                                    initial={{ opacity: 0, y: 50, scale: 0.95 }}
                                    animate={{ opacity: 1, y: 0, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ type: "spring", damping: 25, stiffness: 200 }}
                                    className="bg-white rounded-[2.5rem] shadow-2xl border border-slate-200 overflow-hidden h-[750px] relative flex flex-col"
                                >
                                    <div className="absolute top-6 left-6 right-6 z-[10] flex justify-between items-start pointer-events-none">
                                        <motion.div 
                                            initial={{ x: -20, opacity: 0 }}
                                            animate={{ x: 0, opacity: 1 }}
                                            className="bg-white/95 backdrop-blur-md px-6 py-4 rounded-2xl shadow-xl border border-slate-100 pointer-events-auto"
                                        >
                                            <div className="flex items-center gap-3">
                                                <span className="relative flex h-3 w-3">
                                                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                                                  <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
                                                </span>
                                                <div>
                                                    <p className="font-bold text-slate-800 text-sm leading-none">{markers.length} Agencies Found</p>
                                                    <p className="text-xs text-slate-400 font-semibold mt-1">Click a marker to donate</p>
                                                </div>
                                            </div>
                                        </motion.div>

                                        <button
                                            onClick={() => setShowMap(false)}
                                            className="bg-white/95 backdrop-blur-md text-slate-400 hover:text-red-500 hover:bg-red-50 p-4 rounded-2xl shadow-xl border border-slate-100 transition-all pointer-events-auto group"
                                        >
                                            <X size={24} className="group-hover:scale-110 transition-transform" />
                                        </button>
                                    </div>

                                    <MapComponent
                                        markers={markers}
                                        userLocation={currentUser.location}
                                        onMarkerClick={handleMarkerClick}
                                    />
                                </motion.div>
                            )}
                        </AnimatePresence>
                    </div>

                </motion.div>

                {/* Donation Modal Overlay */}
                <AnimatePresence>
                    {selectedReceiver && (
                        <motion.div 
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm"
                        >
                            <motion.div 
                                initial={{ scale: 0.9, y: 30, opacity: 0 }}
                                animate={{ scale: 1, y: 0, opacity: 1 }}
                                exit={{ scale: 0.9, y: 30, opacity: 0 }}
                                className="bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-emerald-500 to-teal-500" />
                                
                                <button
                                    onClick={() => setSelectedReceiver(null)}
                                    className="absolute top-6 right-6 p-2 rounded-xl text-slate-300 hover:text-slate-500 hover:bg-slate-50 transition-all"
                                >
                                    <X size={24} />
                                </button>

                                <div className="p-8 md:p-10">
                                    {!showSuccess ? (
                                        <>
                                            <div className="mb-8">
                                                <div className="flex items-center gap-4 mb-2">
                                                    <div className="p-3 bg-emerald-50 text-emerald-600 rounded-xl">
                                                        <Heart size={24} fill="currentColor" />
                                                    </div>
                                                    <span className="font-bold text-slate-400 text-xs uppercase tracking-wider">New Donation</span>
                                                </div>
                                                <h2 className="text-3xl font-black text-slate-800 leading-tight">
                                                    Donate to <br/>
                                                    <span className="text-emerald-600">{selectedReceiver.name}</span>
                                                </h2>
                                            </div>

                                            <div className="bg-slate-50 p-5 rounded-2xl border border-slate-100 mb-8 flex items-start gap-4">
                                                <div className="mt-1">
                                                    <div className="w-2 h-2 rounded-full bg-orange-400 ring-4 ring-orange-100" />
                                                </div>
                                                <div>
                                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wide mb-1">They Currently Need</p>
                                                    <p className="font-semibold text-slate-700 text-lg leading-snug">{selectedReceiver.need}</p>
                                                </div>
                                            </div>

                                            <form onSubmit={handleSubmit} className="space-y-6">
                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Donation Type</label>
                                                    <div className="relative">
                                                        <select
                                                            className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 font-bold text-slate-700 outline-none focus:border-emerald-500 focus:bg-white transition-all appearance-none"
                                                            value={formData.foodType}
                                                            onChange={(e) => setFormData({ ...formData, foodType: e.target.value })}
                                                        >
                                                            <option value="Food">Cooked / Raw Food</option>
                                                            <option value="Packed item">Packed Items</option>
                                                            <option value="Daily essential needs">Essentials (Hygiene, etc.)</option>
                                                        </select>
                                                        <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.5 4.5L6 8L9.5 4.5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                </div>

                                                <div className="space-y-2">
                                                    <label className="text-xs font-bold uppercase tracking-wider text-slate-400 ml-1">Quantity (KG / Units)</label>
                                                    <input
                                                        className="w-full p-4 rounded-xl bg-slate-50 border-2 border-slate-100 font-bold text-slate-700 text-xl outline-none focus:border-emerald-500 focus:bg-white transition-all placeholder:text-slate-300"
                                                        type="number"
                                                        min="1"
                                                        value={formData.quantity}
                                                        onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                                                        placeholder="0"
                                                        required
                                                    />
                                                </div>

                                                <motion.button 
                                                    whileHover={{ scale: 1.02 }}
                                                    whileTap={{ scale: 0.98 }}
                                                    type="submit" 
                                                    disabled={isSubmitting}
                                                    className="w-full py-5 bg-slate-900 text-white rounded-2xl font-bold text-lg shadow-xl shadow-slate-900/20 hover:shadow-2xl hover:bg-slate-800 transition-all flex items-center justify-center gap-2 mt-4 disabled:opacity-70 disabled:cursor-not-allowed"
                                                >
                                                    {isSubmitting ? (
                                                        <span className="animate-pulse">Processing...</span>
                                                    ) : (
                                                        <>Confirm Donation <CheckCircle size={20} /></>
                                                    )}
                                                </motion.button>
                                            </form>
                                        </>
                                    ) : (
                                        <div className="flex flex-col items-center text-center py-10">
                                            <motion.div 
                                                initial={{ scale: 0 }}
                                                animate={{ scale: 1 }}
                                                type="spring"
                                                className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 mb-8"
                                            >
                                                <CheckCircle size={48} />
                                            </motion.div>
                                            <h2 className="text-3xl font-black text-slate-900 mb-4">Pledge Successful!</h2>
                                            <p className="text-slate-500 text-lg font-medium leading-relaxed max-w-xs mx-auto">
                                                The agency has been notified. Thank you for making a difference today.
                                            </p>
                                        </div>
                                    )}
                                </div>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

const StatBox = ({ icon: Icon, label, value, color, bg, border }) => (
    <div className={`p-4 rounded-2xl ${bg} border ${border} flex flex-col items-center text-center transition-all hover:scale-105 hover:shadow-sm`}>
        <Icon size={18} className={`${color} mb-2`} />
        <div className={`text-lg font-black ${color} tracking-tight`}>{value}</div>
        <div className={`text-[9px] font-bold uppercase tracking-widest opacity-60 ${color} mt-0.5`}>{label}</div>
    </div>
);

export default DonorDashboard;
