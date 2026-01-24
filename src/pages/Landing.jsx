import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Users, Heart, ArrowRight, AlertTriangle } from 'lucide-react';

// Import local images
import heroBg from '../assets/images/Header.png';
import orphanageImg from '../assets/images/orphanage_real.jpg';
import oldAgeImg from '../assets/images/oldage_real.jpg';
import homelessImg from '../assets/images/homeless_real.jpg';
import realityImg from '../assets/images/hunger_reality.png';
import communityImg from '../assets/images/header_bg.png';
import volunteerImg from '../assets/images/volunteer.png';
import childEatingImg from '../assets/images/child_eating.png';

const Landing = () => {
    return (
        <div className="landing-page">
            {/* Hero Section with Indian Context Background */}
            <section className="hero relative flex items-center justify-center" style={{
                height: '75vh',
                minHeight: '600px',
                backgroundImage: `url(${heroBg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                color: 'white'
            }}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30"></div>

                <div className="container relative z-10 text-center flex flex-col items-center gap-lg">
                    <div className="glass px-6 py-2 rounded-full mb-4 animate-pulse border-none bg-white/10 text-orange-200 font-bold tracking-wider uppercase text-sm">
                        Join the Movement to End Hunger
                    </div>
                    <h1 style={{ fontSize: '4.5rem', fontWeight: '900', lineHeight: 1.1, textShadow: '0 4px 10px rgba(0,0,0,0.5)' }}>
                        Feed India. <br />
                        <span style={{ color: '#FF9933' }}>Feed Hope.</span>
                    </h1>
                    <p style={{ fontSize: '1.4rem', maxWidth: '700px', margin: '0 auto', color: '#e0e0e0', fontWeight: '500' }}>
                        Connect directly with local langars, shelters, and orphanages. Your surplus food can save a life today.
                    </p>
                    <div className="flex gap-md mt-8">
                        <Link to="/login" className="btn btn-primary" style={{ padding: '1.2rem 3rem', fontSize: '1.2rem', borderRadius: '50px', boxShadow: '0 0 20px rgba(255, 153, 51, 0.4)' }}>
                            Donate Food Now <ArrowRight size={24} />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Impact Stats */}
            <section style={{ padding: '4rem 0', background: 'white' }}>
                <div className="container">
                    <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                        <div className="card text-center flex flex-col items-center gap-sm">
                            <div className="icon-box" style={{ background: '#dcfce7', padding: '1rem', borderRadius: '50%', color: 'var(--color-primary)' }}>
                                <Heart size={32} />
                            </div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>8B+</h3>
                            <p className="text-muted">Pounds Rescued</p>
                        </div>
                        <div className="card text-center flex flex-col items-center gap-sm">
                            <div className="icon-box" style={{ background: '#dbeafe', padding: '1rem', borderRadius: '50%', color: 'var(--color-secondary)' }}>
                                <Users size={32} />
                            </div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>350+</h3>
                            <p className="text-muted">Partner Agencies</p>
                        </div>
                        <div className="card text-center flex flex-col items-center gap-sm">
                            <div className="icon-box" style={{ background: '#fef3c7', padding: '1rem', borderRadius: '50%', color: '#d97706' }}>
                                <MapPin size={32} />
                            </div>
                            <h3 style={{ fontSize: '2.5rem', fontWeight: 'bold' }}>50</h3>
                            <p className="text-muted">States Covered</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Who We Help - New Cards Section */}
            <section style={{ padding: '4rem 0', background: '#fff7ed' }}>
                <div className="container">
                    <div className="text-center mb-10">
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#9a3412' }}>Who We Help</h2>
                        <div style={{ width: '60px', height: '4px', background: '#ea580c', margin: '0.5rem auto' }}></div>
                        <p className="text-muted" style={{ maxWidth: '600px', margin: '1rem auto' }}>
                            We ensure your support reaches the most vulnerable members of our society.
                        </p>
                    </div>
                    <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem' }}>
                        {/* Card 1: Orphanages */}
                        <div className="card p-0 overflow-hidden border-none shadow-md hover:shadow-lg transition-all bg-white">
                            <div style={{ height: '220px', overflow: 'hidden' }}>
                                <img src={orphanageImg} alt="Orphanage" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800">Orphanage Homes</h3>
                                <p className="text-muted text-sm">Providing nutritious meals and happiness to children in orphanages across the city.</p>
                            </div>
                        </div>

                        {/* Card 2: Old Age Homes */}
                        <div className="card p-0 overflow-hidden border-none shadow-md hover:shadow-lg transition-all bg-white">
                            <div style={{ height: '220px', overflow: 'hidden' }}>
                                <img src={oldAgeImg} alt="Old Age Home" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800">Old Age Homes</h3>
                                <p className="text-muted text-sm">Delivering respect and comfort food to our elders who have been abandoned or are in need.</p>
                            </div>
                        </div>

                        {/* Card 3: Homeless Families */}
                        <div className="card p-0 overflow-hidden border-none shadow-md hover:shadow-lg transition-all bg-white">
                            <div style={{ height: '220px', overflow: 'hidden' }}>
                                <img src={homelessImg} alt="Homeless Families" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-bold mb-2 text-gray-800">Homeless Families</h3>
                                <p className="text-muted text-sm">Supporting migrant labor families and those living on the streets with dignity.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* The Reality of Hunger - Redesigned Section with Image Background */}
            <section style={{
                padding: '8rem 0',
                color: 'white',
                position: 'relative',
                overflow: 'hidden',
                backgroundImage: `url(${realityImg})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed'
            }}>
                {/* High-contrast dark overlay */}
                <div style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(to right, rgba(2, 6, 23, 0.95) 0%, rgba(2, 6, 23, 0.8) 50%, rgba(2, 6, 23, 0.6) 100%)',
                    zIndex: 1
                }}></div>

                <div className="container relative z-10 flex flex-col items-center text-center">
                    <div className="max-w-4xl">
                        <div className="inline-flex items-center gap-sm px-4 py-2 rounded-full glass-effect mb-6 border border-red-500/30">
                            <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse"></div>
                            <span className="text-xs font-bold uppercase tracking-widest text-red-500">The Global Reality</span>
                        </div>

                        <h2 style={{ fontSize: '3.5rem', fontWeight: '900', marginBottom: '2.5rem', lineHeight: 1.1, letterSpacing: '-1px' }}>
                            Hunger kills more people than <span className="text-gradient-orange">AIDS, malaria</span> and terrorism combined.
                        </h2>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-12 mb-16">
                            <div className="glass-card p-8 flex flex-col items-center gap-4 text-center">
                                <div className="p-4 rounded-2xl bg-red-500/20 text-red-500 border border-red-500/20 shadow-glow-orange mb-2">
                                    <AlertTriangle size={36} />
                                </div>
                                <div>
                                    <h4 className="text-4xl font-black text-white">190 Million+</h4>
                                    <p className="text-slate-300 text-lg font-medium mt-2">Indians go to bed hungry <br /> every single night.</p>
                                </div>
                            </div>

                            <div className="glass-card p-8 flex flex-col items-center gap-4 text-center">
                                <div className="p-4 rounded-2xl bg-orange-500/20 text-orange-500 border border-orange-500/20 shadow-glow-orange mb-2">
                                    <Users size={36} />
                                </div>
                                <div>
                                    <h4 className="text-4xl font-black text-white">1/3rd</h4>
                                    <p className="text-slate-300 text-lg font-medium mt-2">Of the world's malnourished <br /> children live in India.</p>
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row items-center justify-center gap-lg">
                            <Link to="/register" className="btn btn-primary hover-glow-orange" style={{
                                padding: '1.5rem 3.5rem',
                                fontSize: '1.25rem',
                                background: 'linear-gradient(135deg, #f97316 0%, #ea580c 100%)',
                                border: 'none',
                                borderRadius: '16px',
                                boxShadow: '0 10px 25px -5px rgba(249, 115, 22, 0.4)'
                            }}>
                                Join the Rescue Mission
                            </Link>
                        </div>

                        <div className="mt-12 glass-effect p-6 rounded-2xl inline-block border border-white/10">
                            <p className="text-slate-200 text-sm font-medium italic">
                                "Surplus food at weddings and events often goes to waste while others go hungry. <br /> Your small action can make a life-saving difference."
                            </p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Impact Stories - Multiple Images as Cards */}
            <section style={{ padding: '6rem 0', background: 'white' }}>
                <div className="container">
                    <div className="text-center mb-12">
                        <h2 style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0f172a' }}>Impact in Action</h2>
                        <p className="text-muted" style={{ maxWidth: '600px', margin: '0 auto' }}>See how your donations are transforming lives every single day across the country.</p>
                    </div>

                    <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {/* Card 1 */}
                        <div className="card overflow-hidden p-0 border-none shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
                            <div style={{ width: '100%', height: '192px' }}>
                                <img src={communityImg} alt="Community Langars" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-2">Community Langars</h3>
                                <p className="text-muted text-sm mb-4">Local shelters receiving fresh produce to support families in need during the holidays.</p>
                                <div className="mt-auto text-primary font-bold text-sm">Read Story →</div>
                            </div>
                        </div>

                        {/* Card 2 */}
                        <div className="card overflow-hidden p-0 border-none shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
                            <div style={{ width: '100%', height: '192px' }}>
                                <img src={volunteerImg} alt="Volunteer" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-2">Volunteer Heroes</h3>
                                <p className="text-muted text-sm mb-4">Meet Sarah, who has rescued over 500 meals this month alone using our app.</p>
                                <div className="mt-auto text-primary font-bold text-sm">Read Story →</div>
                            </div>
                        </div>

                        {/* Card 3 */}
                        <div className="card overflow-hidden p-0 border-none shadow-lg hover:shadow-xl transition-all h-full flex flex-col">
                            <div style={{ width: '100%', height: '192px' }}>
                                <img src={childEatingImg} alt="Nourishing Futures" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                            </div>
                            <div className="p-6 flex-1 flex flex-col">
                                <h3 className="text-xl font-bold mb-2">Nourishing Futures</h3>
                                <p className="text-muted text-sm mb-4">Healthy meals provided to after-school programs ensure kids can focus on learning.</p>
                                <div className="mt-auto text-primary font-bold text-sm">Read Story →</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works */}
            <section style={{ padding: '5rem 0', background: '#f8fafc' }}>
                <div className="container text-center">
                    <h2 style={{ fontSize: '2.5rem', marginBottom: '3rem', fontWeight: 'bold' }}>How It Works</h2>
                    <div className="grid-3" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <div className="step">
                            <div style={{ fontSize: '5rem', fontWeight: '900', color: '#e2e8f0', lineHeight: 1 }}>01</div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>Post Donation</h3>
                            <p className="text-muted">Share details about your surplus food donation through our app or website.</p>
                        </div>
                        <div className="step">
                            <div style={{ fontSize: '5rem', fontWeight: '900', color: '#e2e8f0', lineHeight: 1 }}>02</div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>Match & Rescue</h3>
                            <p className="text-muted">A volunteer or partner agency matches with your donation and picks it up.</p>
                        </div>
                        <div className="step">
                            <div style={{ fontSize: '5rem', fontWeight: '900', color: '#e2e8f0', lineHeight: 1 }}>03</div>
                            <h3 style={{ fontSize: '1.5rem', fontWeight: 'bold', margin: '1rem 0' }}>Track Impact</h3>
                            <p className="text-muted">See exactly where your food went and how many meals you provided.</p>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
