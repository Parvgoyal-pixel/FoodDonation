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
        <div className="card text-white relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',  // Feeding America Orange
                border: 'none',
                padding: '2rem',
                minHeight: '200px',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center'
            }}>

            <div style={{ position: 'absolute', top: '1rem', left: '1rem', opacity: 0.2 }}>
                <Quote size={64} fill="white" />
            </div>

            <div className="relative z-10 text-center">
                <p style={{ fontSize: '1.25rem', fontStyle: 'italic', marginBottom: '1rem', lineHeight: 1.4 }}>
                    "{quote.text}"
                </p>
                <div style={{ fontSize: '0.9rem', fontWeight: 'bold', opacity: 0.9 }}>
                    — {quote.author}
                </div>
            </div>

            {/* Progress Dots */}
            <div className="flex justify-center gap-2 mt-6">
                {QUOTES.map((_, i) => (
                    <div
                        key={i}
                        style={{
                            width: '8px',
                            height: '8px',
                            borderRadius: '50%',
                            background: 'white',
                            opacity: i === index ? 1 : 0.3,
                            transition: 'opacity 0.3s ease'
                        }}
                    />
                ))}
            </div>
        </div>
    );
};

export default MotivationCard;
