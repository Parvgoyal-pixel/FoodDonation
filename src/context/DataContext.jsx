import React, { createContext, useContext, useState, useEffect } from 'react';

const DataContext = createContext();

export const DataProvider = ({ children }) => {
    const [receivers, setReceivers] = useState([]);
    const [donations, setDonations] = useState([]);
    const [users, setUsers] = useState([]);
    const [currentUser, setCurrentUser] = useState(() => {
        const saved = localStorage.getItem('currentUser');
        return saved ? JSON.parse(saved) : null;
    });
    const [loading, setLoading] = useState(true);

    // Initial Data Fetch
    useEffect(() => {
        if (currentUser) {
            // Re-validate token if we had one, or just fetch data
            // For now, just fetching data is enough as we don't have strict token expiry handling in this demo
        }
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [usersRes, donationsRes] = await Promise.all([
                fetch('/api/users'),
                fetch('/api/donations')
            ]);

            const usersData = await usersRes.json();
            const donationsData = await donationsRes.json();

            setUsers(usersData);
            setReceivers(usersData.filter(u => u.role === 'receiver').map(u => ({
                ...u,
                id: u._id, // Ensure ID mapping
                ...u.receiverData
            })));
            setDonations(donationsData.map(d => ({ ...d, id: d._id })));
        } catch (error) {
            console.error("Error fetching data:", error);
        } finally {
            setLoading(false);
        }
    };

    // Calculate User Stats
    const getDonorStats = () => {
        if (!currentUser) return { totalDonations: 0, totalFood: 0, totalPeople: 0, envImpact: 0, wasteAvoided: 0 };
        const myDonations = donations.filter(d => d.donorId === currentUser._id);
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
        const myDonations = donations.filter(d => d.receiverId === currentUser._id);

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

    const login = async (email, password, role) => {
        try {
            const res = await fetch('/api/auth/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email, password, role })
            });
            const data = await res.json();
            if (res.ok) {
                setCurrentUser(data);
                localStorage.setItem('currentUser', JSON.stringify(data));
                return { success: true, role: data.role };
            } else {
                return { success: false, message: data.message };
            }
        } catch (error) {
            return { success: false, message: 'Network Error' };
        }
    };

    const logout = () => {
        setCurrentUser(null);
        localStorage.removeItem('currentUser');
    };

    const registerUser = async (userData) => {
        try {
            const res = await fetch('/api/auth/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(userData)
            });
            const data = await res.json();
            if (res.ok) {
                setCurrentUser(data);
                localStorage.setItem('currentUser', JSON.stringify(data));
                // Refresh local lists
                fetchData();
                return { success: true, role: data.role };
            } else {
                console.error(data.message);
                return { success: false, message: data.message || 'Registration failed' };
            }
        } catch (error) {
            console.error(error);
            return { success: false, message: 'Network Error' };
        }
    };

    const addDonation = async (donation) => {
        const newDonation = {
            donorId: currentUser._id,
            donorName: currentUser.name || 'Anonymous',
            ...donation
        };
        try {
            const res = await fetch('/api/donations', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newDonation)
            });
            if (res.ok) {
                fetchData(); // Refresh donations
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error adding donation", error);
            return false;
        }
    };

    const updateDonationStatus = async (id, newStatus) => {
        try {
            const res = await fetch(`/api/donations/${id}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ status: newStatus })
            });
            if (res.ok) {
                // Optimistic update
                setDonations(donations.map(d =>
                    d.id === id ? { ...d, status: newStatus } : d
                ));
                return true;
            }
            return false;
        } catch (error) {
            console.error("Error updating status", error);
            return false;
        }
    };

    const getMapMarkers = (role) => {
        // Map users to markers
        const markers = users.map(u => ({
            id: u._id,
            name: u.name,
            lat: u.location?.lat,
            lng: u.location?.lng,
            markerType: u.role,
            // For receivers
            need: u.receiverData?.need
        })).filter(m => m.lat && m.lng); // Only those with location

        return markers;
    };

    // Feedback API
    const submitFeedback = async (feedbackData) => {
        if (!currentUser) return { success: false, message: 'Must be logged in' };
        try {
            const res = await fetch('/api/feedback', {
                method: 'POST',
                headers: { 
                    'Content-Type': 'application/json',
                    'user-id': currentUser._id
                },
                body: JSON.stringify(feedbackData)
            });
            const data = await res.json();
            return { success: res.ok, message: data.message || 'Feedback submitted' };
        } catch (error) {
            return { success: false, message: 'Network error' };
        }
    };

    const getUserFeedback = async () => {
        if (!currentUser) return [];
        try {
            const res = await fetch('/api/feedback/mine', {
                headers: { 'user-id': currentUser._id }
            });
            if (res.ok) return await res.json();
            return [];
        } catch (error) {
            console.error(error);
            return [];
        }
    };

    const deleteFeedback = async (id) => {
        if (!currentUser) return false;
        try {
            const res = await fetch(`/api/feedback/${id}`, {
                method: 'DELETE',
                headers: { 'user-id': currentUser._id }
            });
            return res.ok;
        } catch (error) {
            return false;
        }
    };

    return (
        <DataContext.Provider value={{
            receivers,
            donations,
            users,
            currentUser,
            loading,
            setCurrentUser,
            login,
            logout,
            registerUser,
            getDonorStats,
            getReceiverStats,
            addDonation,
            updateDonationStatus,
            getMapMarkers,
            submitFeedback, 
            getUserFeedback, 
            deleteFeedback
        }}>
            {children}
        </DataContext.Provider>
    );
};

export const useData = () => useContext(DataContext);
