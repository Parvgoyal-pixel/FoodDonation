import React, { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { MapPin, Navigation, TrendingUp, Package, Clock, User, CheckCircle, Shield } from 'lucide-react';
import MapComponent from '../components/MapComponent';

const VolunteerDashboard = () => {
    const { currentUser, getMapMarkers } = useData();
    const [showMap, setShowMap] = useState(true);

    if (!currentUser) return <Navigate to="/login" />;

    if (currentUser?.role !== 'volunteer') {
        return <Navigate to="/home" />;
    }

    const markers = getMapMarkers('volunteer');

    return (
        <div className="container" style={{ padding: '2rem 1rem', paddingTop: '7rem', minHeight: '100vh' }}>
            <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-center gap-md">
                <div>
                    <div className="flex items-center gap-sm mb-2">
                        <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></div>
                        <span className="text-[10px] font-black uppercase tracking-widest text-blue-500">Volunteer Hero</span>
                    </div>
                    <h1 style={{ fontSize: '2.25rem', fontWeight: '900', letterSpacing: '-1px' }}>
                        Ready to Help, <span className="text-blue-600">{currentUser.name}</span>?
                    </h1>
                    <p className="text-muted font-medium">Find donors and receivers who need assistance with logistics.</p>
                </div>

                <div className="flex gap-4 w-full md:w-auto">
                    <div className="glass-card px-6 py-4 flex flex-col items-center bg-blue-50 shadow-lg border-none">
                        <div className="text-3xl font-black text-blue-600">0</div>
                        <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Completed Tasks</div>
                    </div>
                </div>
            </header>

            <div className="grid grid-cols-1 lg:grid-cols-4 gap-lg">
                <div className="lg:col-span-3">
                    <div className="card border-none p-0 shadow-2xl relative bg-white"
                        style={{ height: '600px', borderRadius: '2rem', overflow: 'hidden' }}>
                        <div style={{ position: 'absolute', top: '1.5rem', left: '1.5rem', zIndex: 999 }}>
                            <div className="glass-effect px-5 py-3 rounded-2xl shadow-lg border border-white/20 flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full bg-blue-500 animate-pulse"></div>
                                <span style={{ fontWeight: '700', fontSize: '0.9rem', color: 'var(--color-text-main)' }}>
                                    {markers.length} Missions Nearby
                                </span>
                            </div>
                        </div>
                        <MapComponent
                            markers={markers}
                            userLocation={currentUser.location}
                        />
                    </div>
                </div>

                <div className="flex flex-col gap-md">
                    <div className="card border-none shadow-xl bg-blue-600 text-white p-8 rounded-[2.5rem]">
                        <h3 className="font-black text-xl mb-6 flex items-center gap-sm">
                            <Shield size={24} className="text-blue-200" />
                            Recent Missions
                        </h3>
                        <div className="flex flex-col gap-4">
                            <div className="bg-white/10 p-4 rounded-2xl border border-white/10 text-center">
                                <p className="text-sm font-medium opacity-80 italic">No missions yet. <br /> Join a delivery by clicking on markers!</p>
                            </div>
                        </div>
                    </div>

                    <div className="card border-none shadow-lg bg-white p-6 rounded-[2rem]">
                        <h4 className="font-bold flex items-center gap-sm mb-4 text-slate-800">
                            Quick Tips
                        </h4>
                        <ul className="text-sm text-slate-500 flex flex-col gap-3">
                            <li className="flex gap-2">
                                <div className="min-w-[4px] h-4 bg-blue-400 rounded-full mt-1"></div>
                                Use the map to find active donors (Orange) and receivers (Green).
                            </li>
                            <li className="flex gap-2">
                                <div className="min-w-[4px] h-4 bg-blue-400 rounded-full mt-1"></div>
                                Contact the donor to confirm pickup.
                            </li>
                            <li className="flex gap-2">
                                <div className="min-w-[4px] h-4 bg-blue-400 rounded-full mt-1"></div>
                                Ensure food hygiene protocol is followed.
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default VolunteerDashboard;
