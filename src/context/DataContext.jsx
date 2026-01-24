import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

// Mock Initial Data
const INITIAL_USERS = [
    { id: 'u1', email: 'donor@example.com', password: 'password', name: 'Pratik Raj', role: 'donor', location: { lat: 28.6100, lng: 77.2050 } },
    { id: 1, email: 'hope@example.com', password: 'password', name: 'Hope Orphanage', role: 'receiver', location: { lat: 28.6139, lng: 77.2090 }, needsList: ["Milk (20L)", "Rice (50kg)"] },
    { id: 'v1', email: 'volunteer@example.com', password: 'password', name: 'Rahul Sharma', role: 'volunteer', location: { lat: 28.6180, lng: 77.2120 } }
];

const INITIAL_RECEIVERS = [
    { id: 1, name: "Hope Orphanage", lat: 28.6139, lng: 77.2090, need: "Milk, Rice", needsList: ["Milk (20L)", "Rice (50kg)"], people: 45, type: "Orphanage" },
    { id: 2, name: "City Shelter", lat: 28.6200, lng: 77.2100, need: "Blankets, Bread", needsList: ["Bread (100 loaves)", "Blankets (20)"], people: 120, type: "Shelter" },
    { id: 3, name: "Community Kitchen", lat: 28.6050, lng: 77.2150, need: "Vegetables, Oil", needsList: ["Potatoes (30kg)", "Cooking Oil (15L)"], people: 200, type: "NGO" },
    { id: 4, name: "Elder Care Home", lat: 28.6250, lng: 77.2000, need: "Fruits, Medicines", needsList: ["Bananas (5 Dozen)", "Apples (10kg)"], people: 30, type: "Old Age Home" },
];

const INITIAL_DONATIONS = [
    { id: 101, donorId: 'u1', donorName: 'Pratik Raj', receiverId: 1, items: "Milk (10L)", date: "2026-01-18", status: "Delivered", kg: 10, peopleHelped: 40, category: 'Food' },
    { id: 102, donorId: 'u1', donorName: 'Pratik Raj', receiverId: 2, items: "Bread (50 loaves)", date: "2026-01-19", status: "In Transit", kg: 15, peopleHelped: 50, category: 'Packed item' },
];

// Helper to get from localStorage or return default
const getStorageItem = (key, defaultValue) => {
    const stored = localStorage.getItem(key);
    return stored ? JSON.parse(stored) : defaultValue;
};

export const DataProvider = ({ children }) => {
    const [receivers, setReceivers] = useState(() => getStorageItem('receivers', INITIAL_RECEIVERS));
    const [donations, setDonations] = useState(() => getStorageItem('donations', INITIAL_DONATIONS));
    const [users, setUsers] = useState(() => getStorageItem('users', INITIAL_USERS));

    const [currentUser, setCurrentUser] = useState(() => getStorageItem('currentUser', null));

    // Persist to localStorage whenever state changes
    useEffect(() => {
        localStorage.setItem('receivers', JSON.stringify(receivers));
    }, [receivers]);

    useEffect(() => {
        localStorage.setItem('donations', JSON.stringify(donations));
    }, [donations]);

    useEffect(() => {
        localStorage.setItem('users', JSON.stringify(users));
    }, [users]);

    useEffect(() => {
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
    }, [currentUser]);

    // Calculate User Stats
    const getDonorStats = () => {
        if (!currentUser) return { totalDonations: 0, totalFood: 0, totalPeople: 0, envImpact: 0, wasteAvoided: 0 };
        const myDonations = donations.filter(d => d.donorId === currentUser.id);
        const totalFood = myDonations.reduce((acc, curr) => acc + (curr.kg || 0), 0);
        const totalPeople = myDonations.reduce((acc, curr) => acc + (curr.peopleHelped || 0), 0);

        // 1kg food saved = ~2.5kg CO2 avoided
        const envImpact = (totalFood * 2.5).toFixed(1);

        return {
            totalDonations: myDonations.length,
            totalFood, // in kg
            totalPeople,
            envImpact,
            wasteAvoided: totalFood
        };
    };

    const getReceiverStats = () => {
        if (!currentUser || currentUser.role !== 'receiver') return [];
        const myDonations = donations.filter(d => d.receiverId === currentUser.id);

        // Group by donor to see who donated how much
        const donorStats = myDonations.reduce((acc, curr) => {
            const donorName = curr.donorName || 'Anonymous';
            if (!acc[donorName]) {
                acc[donorName] = { name: donorName, totalQuantity: 0, items: [] };
            }
            acc[donorName].totalQuantity += curr.kg || 0;
            acc[donorName].items.push(curr.items);
            return acc;
        }, {});

        return Object.values(donorStats);
    };

    const login = (email, password) => {
        const user = users.find(u => u.email === email && u.password === password);
        if (user) {
            setCurrentUser(user);
            return { success: true, role: user.role };
        }
        return { success: false, message: 'Invalid credentials' };
    };

    const logout = () => {
        setCurrentUser(null);
    };

    const registerUser = (userData) => {
        const newUser = {
            id: Date.now(),
            ...userData
        };

        setUsers([...users, newUser]);

        if (userData.role === 'receiver') {
            const newReceiver = {
                id: newUser.id,
                name: newUser.name,
                lat: newUser.location.lat,
                lng: newUser.location.lng,
                need: 'Recently Joined',
                needsList: [],
                people: 0,
                type: 'NGO'
            };
            setReceivers([...receivers, newReceiver]);
        }

        setCurrentUser(newUser);
        return true;
    };

    const addDonation = (donation) => {
        const newDonation = {
            id: Date.now(),
            donorId: currentUser.id,
            donorName: currentUser.name || 'Anonymous',
            date: new Date().toISOString().split('T')[0],
            status: "Pending",
            ...donation
        };
        setDonations([newDonation, ...donations]);
    };

    const updateDonationStatus = (id, newStatus) => {
        setDonations(donations.map(d =>
            d.id === id ? { ...d, status: newStatus } : d
        ));
    };

    const getMapMarkers = (role) => {
        // As requested: "every user can see the location of donar and reciver and volentier"
        // So we return ALL markers regardless of the role passed, or we can just return everything.
        
        const donors = users.filter(u => u.role === 'donor').map(u => ({
            id: u.id,
            name: u.name,
            lat: u.location.lat,
            lng: u.location.lng,
            markerType: 'donor'
        }));

        const volunteers = users.filter(u => u.role === 'volunteer').map(u => ({
            id: u.id,
            name: u.name,
            lat: u.location.lat,
            lng: u.location.lng,
            markerType: 'volunteer'
        }));

        const receiversMarkers = receivers.map(r => ({ ...r, markerType: 'receiver' }));

        return [...donors, ...volunteers, ...receiversMarkers];
    };

    return (
        <DataContext.Provider value={{
            receivers,
            donations,
            users,
            currentUser,
            setCurrentUser,
            login,
            logout,
            registerUser,
            getDonorStats,
            getReceiverStats,
            addDonation,
            updateDonationStatus,
            getMapMarkers
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
