import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Star, MessageSquare, Trash2, CheckCircle, Loader2, Send } from 'lucide-react';
import { useData } from '../context/DataContext';
import { useToast } from '../context/ToastContext';

const FeedbackModal = ({ isOpen, onClose }) => {
    const { submitFeedback, getUserFeedback, deleteFeedback } = useData();
    const { showToast } = useToast();
    const [mode, setMode] = useState('new'); // 'new' or 'history'
    const [history, setHistory] = useState([]);
    
    // Form State
    const [rating, setRating] = useState(0);
    const [hoverRating, setHoverRating] = useState(0);
    const [category, setCategory] = useState('Suggestion');
    const [message, setMessage] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [success, setSuccess] = useState(false);

    useEffect(() => {
        if (isOpen && mode === 'history') {
            loadHistory();
        }
    }, [isOpen, mode]);

    const loadHistory = async () => {
        const data = await getUserFeedback();
        setHistory(data);
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (rating === 0) return showToast('Please select a rating star', 'error');
        
        setIsSubmitting(true);
        const result = await submitFeedback({ rating, category, message });
        setIsSubmitting(false);
        
        if (result.success) {
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                setRating(0);
                setMessage('');
                onClose();
                showToast('Feedback submitted successfully!', 'success');
            }, 2000);
        } else {
            showToast(result.message, 'error');
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Delete this feedback?')) {
            const success = await deleteFeedback(id);
            if (success) loadHistory();
        }
    };

    if (!isOpen) return null;

    return (
        <AnimatePresence>
            <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[6000] flex items-center justify-center bg-slate-900/60 backdrop-blur-md p-4"
                onClick={onClose}
            >
                <motion.div 
                    initial={{ scale: 0.95, opacity: 0, y: 20 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.95, opacity: 0, y: 20 }}
                    transition={{ type: "spring", duration: 0.5 }}
                    className="bg-white/95 backdrop-blur-xl rounded-[2rem] w-full max-w-lg overflow-hidden shadow-2xl border border-white/20 relative"
                    onClick={e => e.stopPropagation()}
                >
                    {/* Header */}
                    <div className="bg-gradient-to-r from-slate-900 to-slate-800 text-white p-6 flex justify-between items-center relative overflow-hidden">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-2xl -translate-y-1/2 translate-x-1/2"></div>
                        
                        <div className="relative z-10 flex items-center gap-3">
                            <div className="p-2 bg-white/10 rounded-xl backdrop-blur-sm">
                                <MessageSquare className="text-emerald-400" size={20} />
                            </div>
                            <div>
                                <h2 className="text-lg font-bold leading-tight">Your Voice</h2>
                                <p className="text-xs text-slate-400">Help us improve NourishMap</p>
                            </div>
                        </div>
                        <button onClick={onClose} className="relative z-10 p-2 hover:bg-white/10 rounded-full transition-colors text-slate-400 hover:text-white">
                            <X size={20} />
                        </button>
                    </div>

                    {/* Navigation Tabs */}
                    <div className="flex p-2 gap-2 bg-slate-50 border-b border-slate-100">
                        <button 
                            onClick={() => setMode('new')}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                mode === 'new' 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-500 hover:bg-white/50'
                            }`}
                        >
                            Write Feedback
                        </button>
                        <button 
                            onClick={() => setMode('history')}
                            className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all ${
                                mode === 'history' 
                                ? 'bg-white text-slate-900 shadow-sm border border-slate-200' 
                                : 'text-slate-500 hover:bg-white/50'
                            }`}
                        >
                            History
                        </button>
                    </div>

                    {/* Content Area */}
                    <div className="p-6">
                        {mode === 'new' ? (
                            success ? (
                                <div className="py-16 text-center flex flex-col items-center justify-center">
                                    <motion.div 
                                        initial={{ scale: 0, rotate: -180 }} 
                                        animate={{ scale: 1, rotate: 0 }} 
                                        className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mb-6 shadow-lg shadow-emerald-500/20"
                                    >
                                        <CheckCircle size={40} />
                                    </motion.div>
                                    <h3 className="text-2xl font-black text-slate-900 mb-2">Thank You!</h3>
                                    <p className="text-slate-500 max-w-xs mx-auto">Your feedback has been submitted successfully. We appreciate your input!</p>
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                                    {/* Star Rating */}
                                    <div className="flex flex-col items-center gap-2 mb-2">
                                        <label className="text-xs font-bold uppercase tracking-widest text-slate-400">Rate your experience</label>
                                        <div className="flex gap-1">
                                            {[1, 2, 3, 4, 5].map((star) => (
                                                <button
                                                    key={star}
                                                    type="button"
                                                    onMouseEnter={() => setHoverRating(star)}
                                                    onMouseLeave={() => setHoverRating(0)}
                                                    onClick={() => setRating(star)}
                                                    className="p-1 transition-transform hover:scale-125 focus:outline-none"
                                                >
                                                    <Star 
                                                        size={36} 
                                                        fill={(hoverRating || rating) >= star ? "#fbbf24" : "transparent"} 
                                                        className={`transition-colors duration-200 ${(hoverRating || rating) >= star ? "text-amber-400 drop-shadow-sm" : "text-slate-200"}`} 
                                                    />
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div className="grid grid-cols-1 gap-5">
                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 pl-1 mb-2 block">Category</label>
                                            <div className="relative">
                                                <select 
                                                    value={category} 
                                                    onChange={e => setCategory(e.target.value)}
                                                    className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all appearance-none cursor-pointer"
                                                >
                                                    <option>Suggestion</option>
                                                    <option>Bug Report</option>
                                                    <option>Appreciation</option>
                                                    <option>Other</option>
                                                </select>
                                                <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-slate-400">
                                                    <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m6 9 6 6 6-6"/></svg>
                                                </div>
                                            </div>
                                        </div>

                                        <div>
                                            <label className="text-xs font-bold uppercase tracking-widest text-slate-500 pl-1 mb-2 block">Message</label>
                                            <textarea 
                                                required
                                                value={message}
                                                onChange={e => setMessage(e.target.value)}
                                                rows="4"
                                                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white transition-all resize-none placeholder:text-slate-300"
                                                placeholder="Tell us what you think..."
                                            ></textarea>
                                        </div>
                                    </div>

                                    <button 
                                        type="submit" 
                                        disabled={isSubmitting || rating === 0}
                                        className="w-full py-4 bg-slate-900 text-white font-bold rounded-xl shadow-lg hover:bg-slate-800 hover:shadow-xl hover:scale-[1.01] active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed mt-2"
                                    >
                                        {isSubmitting ? <Loader2 className="animate-spin" /> : <><Send size={18} /> Submit Feedback</>}
                                    </button>
                                </form>
                            )
                        ) : (
                            <div className="flex flex-col gap-3 max-h-[350px] overflow-y-auto pr-1 custom-scrollbar">
                                {history.length === 0 ? (
                                    <div className="text-center py-12">
                                        <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-3 text-slate-300">
                                            <MessageSquare size={24} />
                                        </div>
                                        <h4 className="text-slate-900 font-bold">No feedback yet</h4>
                                        <p className="text-sm text-slate-400">Your past feedback will appear here.</p>
                                    </div>
                                ) : (
                                    history.map(item => (
                                        <motion.div 
                                            initial={{ opacity: 0, y: 10 }}
                                            animate={{ opacity: 1, y: 0 }}
                                            key={item._id} 
                                            className="bg-white p-5 rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow relative group"
                                        >
                                            <div className="flex justify-between items-start mb-2">
                                                <div className="flex items-center gap-2">
                                                    <span className={`text-[10px] font-bold px-2 py-1 rounded-md uppercase tracking-wide ${
                                                        item.category === 'Bug Report' ? 'bg-red-50 text-red-600' :
                                                        item.category === 'Appreciation' ? 'bg-orange-50 text-orange-600' :
                                                        'bg-emerald-50 text-emerald-600'
                                                    }`}>
                                                        {item.category}
                                                    </span>
                                                    <span className="text-xs text-slate-300">•</span>
                                                    <span className="text-xs text-slate-400 font-medium">
                                                        {new Date(item.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                                <button 
                                                    onClick={() => handleDelete(item._id)}
                                                    className="text-slate-300 hover:text-red-500 hover:bg-red-50 p-1.5 rounded-lg transition-all opacity-0 group-hover:opacity-100"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={14} />
                                                </button>
                                            </div>
                                            
                                            <p className="text-slate-700 text-sm leading-relaxed mb-3">{item.message}</p>
                                            
                                            <div className="flex gap-0.5">
                                                {[...Array(5)].map((_, i) => (
                                                    <Star key={i} size={14} fill={i < item.rating ? "#fbbf24" : "transparent"} className={i < item.rating ? "text-amber-400" : "text-slate-200"} />
                                                ))}
                                            </div>
                                        </motion.div>
                                    ))
                                )}
                            </div>
                        )}
                    </div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
};

export default FeedbackModal;
