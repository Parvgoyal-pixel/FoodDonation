import { useState } from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import FeedbackModal from './components/FeedbackModal'
import { DataProvider } from './context/DataContext'
import { ToastProvider } from './context/ToastContext'
import './index.css'

import Landing from './pages/Landing'
import DonorDashboard from './pages/DonorDashboard'
import ReceiverDashboard from './pages/ReceiverDashboard'
import VolunteerDashboard from './pages/VolunteerDashboard'
import About from './pages/About'
import Contact from './pages/Contact'
import Home from './pages/Home'
import Login from './pages/Login'
import Register from './pages/Register'

function App() {
  const [isFeedbackOpen, setIsFeedbackOpen] = useState(false);

  return (
    <DataProvider>
      <ToastProvider>
        <Router>
          <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
            <Navbar />

            <main style={{ flex: 1 }}>
              <Routes>
                <Route path="/" element={<Landing />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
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

            <Footer />

            {/* Floating Feedback Button */}
            <button 
              onClick={() => setIsFeedbackOpen(true)}
              className="fixed bottom-6 right-6 z-50 p-4 bg-gradient-to-r from-emerald-500 to-teal-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all group"
              title="Give Feedback"
            >
               <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-plus group-hover:rotate-12 transition-transform"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/><line x1="9" x2="15" y1="10" y2="10"/><line x1="12" x2="12" y1="7" y2="13"/></svg>
            </button>

            <FeedbackModal isOpen={isFeedbackOpen} onClose={() => setIsFeedbackOpen(false)} />
          </div>
        </Router>
      </ToastProvider>
    </DataProvider>
  )
}

export default App
