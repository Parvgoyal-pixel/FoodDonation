import React, { createContext, useContext, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, AlertCircle, Info, AlertTriangle } from 'lucide-react';

const ToastContext = createContext();

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider = ({ children }) => {
    const [toasts, setToasts] = useState([]);

    const showToast = useCallback((message, type = 'info') => {
        const id = Date.now() + Math.random();
        setToasts(prev => [...prev, { id, message, type }]);

        // Auto remove after 4 seconds
        setTimeout(() => {
            removeToast(id);
        }, 4000);
    }, []);

    const removeToast = useCallback((id) => {
        setToasts(prev => prev.filter(toast => toast.id !== id));
    }, []);

    return (
        <ToastContext.Provider value={{ showToast, removeToast }}>
            {children}
            <div className="fixed top-24 right-6 z-[9999] flex flex-col gap-4 w-full max-w-sm pointer-events-none">
                <AnimatePresence mode="popLayout">
                    {toasts.map(toast => (
                        <Toast key={toast.id} {...toast} onClose={() => removeToast(toast.id)} />
                    ))}
                </AnimatePresence>
            </div>
        </ToastContext.Provider>
    );
};

const Toast = ({ message, type, onClose }) => {
    const config = {
        success: {
            icon: CheckCircle2,
            bg: 'bg-emerald-50',
            border: 'border-emerald-200',
            text: 'text-emerald-800',
            iconColor: 'text-emerald-500',
            shadow: 'shadow-emerald-500/10'
        },
        error: {
            icon: AlertCircle,
            bg: 'bg-rose-50',
            border: 'border-rose-200',
            text: 'text-rose-800',
            iconColor: 'text-rose-500',
            shadow: 'shadow-rose-500/10'
        },
        warning: {
            icon: AlertTriangle,
            bg: 'bg-amber-50',
            border: 'border-amber-200',
            text: 'text-amber-800',
            iconColor: 'text-amber-500',
            shadow: 'shadow-amber-500/10'
        },
        info: {
            icon: Info,
            bg: 'bg-slate-50',
            border: 'border-slate-200',
            text: 'text-slate-800',
            iconColor: 'text-blue-500',
            shadow: 'shadow-slate-500/10'
        }
    };

    const style = config[type] || config.info;
    const Icon = style.icon;

    return (
        <motion.div
            layout
            initial={{ opacity: 0, x: 50, scale: 0.95 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 20, scale: 0.95, transition: { duration: 0.2 } }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`pointer-events-auto flex items-start gap-4 p-4 rounded-2xl shadow-xl border backdrop-blur-md ${style.bg} ${style.border} ${style.shadow}`}
        >
            <div className={`mt-0.5 p-1 rounded-full bg-white shadow-sm ${style.iconColor}`}>
                <Icon size={18} strokeWidth={2.5} />
            </div>
            <div className="flex-1 pt-0.5">
                <p className={`text-sm font-bold ${style.text} leading-snug`}>{message}</p>
            </div>
            <button 
                onClick={onClose} 
                className={`p-1 -mr-1 -mt-1 rounded-lg hover:bg-black/5 transition-colors ${style.text} opacity-50 hover:opacity-100`}
            >
                <X size={16} />
            </button>
        </motion.div>
    );
};
