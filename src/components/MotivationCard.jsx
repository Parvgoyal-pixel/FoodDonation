import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const QUOTES = [
    { text: "If you can't feed a hundred people, then feed just one.", author: "Mother Teresa" },
    { text: "Hunger is not a problem. It is an obscenity. How wonderful is it that nobody need wait a single moment before starting to improve the world.", author: "Anne Frank" },
    { text: "There are people in the world so hungry, that God cannot appear to them except in the form of bread.", author: "Mahatma Gandhi" },
    { text: "We make a living by what we get, but we make a life by what we give.", author: "Winston Churchill" },
    { text: "The war against hunger is truly mankind's war of liberation.", author: "John F. Kennedy" }
];

const MotivationCard = () => {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setIndex((prev) => (prev + 1) % QUOTES.length);
        }, 8000);
        return () => clearInterval(interval);
    }, []);

    const quote = QUOTES[index];

    return (
        <div className="relative overflow-hidden rounded-[2.5rem] min-h-[180px] flex flex-col justify-center p-6 group">
            {/* Glass Background */}
            <div className="absolute inset-0 bg-slate-900/90 backdrop-blur-md border border-white/10 z-0 transition-all duration-500 group-hover:scale-105" />
            
            {/* Ambient Glows */}
            <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/30 rounded-full blur-[50px] pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-32 h-32 bg-emerald-500/20 rounded-full blur-[50px] pointer-events-none" />

            {/* Icon */}
            <div className="absolute top-4 left-4 opacity-10 rotate-12">
                <Quote size={60} className="text-white" />
            </div>

            <div className="relative z-10 text-center">
                <p className="text-lg font-medium text-slate-200 italic leading-relaxed mb-4 relative drop-shadow-md">
                    "{quote.text}"
                </p>
                <div className="inline-block px-3 py-0.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm">
                    <span className="text-[10px] font-bold text-orange-400 tracking-widest uppercase">
                        — {quote.author}
                    </span>
                </div>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mt-6 relative z-10">
                {QUOTES.map((_, i) => (
                    <div
                        key={i}
                        className={`h-1.5 rounded-full transition-all duration-300 ${
                            i === index ? 'w-5 bg-orange-400' : 'w-1.5 bg-slate-700'
                        }`}
                    />
                ))}
            </div>
        </div>
    );
};

export default MotivationCard;
