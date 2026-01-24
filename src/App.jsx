import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import { DataProvider } from './context/DataContext'
import './index.css'

import Landing from './pages/Landing'
import DonorDashboard from './pages/DonorDashboard'
import ReceiverDashboard from './pages/ReceiverDashboard'
import VolunteerDashboard from './pages/VolunteerDashboard'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

// const UserDashboard = () => <div className="container"><h1>Dashboard</h1></div>;

function App() {
  return (
    <DataProvider>
      <Router>
        <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
          <Navbar />

          <main style={{ flex: 1 }}>
            <Routes>
              <Route path="/" element={<Landing />} />
              <Route path="/home" element={<Home />} />
              <Route path="/donor-dashboard" element={<DonorDashboard />} />
              <Route path="/receiver-dashboard" element={<ReceiverDashboard />} />
              <Route path="/volunteer-dashboard" element={<VolunteerDashboard />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              {/* Add more routes as we build */}
              <Route path="*" element={<Navigate to="/" />} />
            </Routes>
          </main>

          <footer style={{ background: '#1e293b', color: 'white', padding: '2rem 0', marginTop: 'auto' }}>
            <div className="container text-center">
              <p>&copy; 2026 NourishMap. Connecting communities.</p>
            </div>
          </footer>
        </div>
      </Router>
    </DataProvider>
  )
}

export default App
