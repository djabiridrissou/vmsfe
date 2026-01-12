import { ArrowRight, Shield, Zap, Users } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
    const navigate = useNavigate();

    return (
        <section className="relative min-h-screen flex items-center justify-center bg-white overflow-hidden">
            <style>{`
                @keyframes sparkle {
                    0%, 100% { opacity: 0; transform: scale(0); }
                    50% { opacity: 1; transform: scale(1); }
                }
                .sparkle {
                    position: absolute;
                    background: radial-gradient(circle, rgba(0,0,0,0.4) 0%, rgba(0,0,0,0.1) 40%, transparent 70%);
                    border-radius: 50%;
                    pointer-events: none;
                }
                .sparkle-1 { width: 3px; height: 3px; top: 10%; left: 15%; animation: sparkle 3s ease-in-out infinite; }
                .sparkle-2 { width: 2px; height: 2px; top: 20%; left: 80%; animation: sparkle 4s ease-in-out infinite 0.5s; }
                .sparkle-3 { width: 4px; height: 4px; top: 30%; left: 40%; animation: sparkle 3.5s ease-in-out infinite 1s; }
                .sparkle-4 { width: 2px; height: 2px; top: 45%; left: 70%; animation: sparkle 4.5s ease-in-out infinite 1.5s; }
                .sparkle-5 { width: 3px; height: 3px; top: 60%; left: 20%; animation: sparkle 3.8s ease-in-out infinite 2s; }
                .sparkle-6 { width: 2px; height: 2px; top: 70%; left: 85%; animation: sparkle 4.2s ease-in-out infinite 2.5s; }
                .sparkle-7 { width: 4px; height: 4px; top: 80%; left: 50%; animation: sparkle 3.3s ease-in-out infinite 0.8s; }
                .sparkle-8 { width: 3px; height: 3px; top: 15%; left: 60%; animation: sparkle 4.8s ease-in-out infinite 1.2s; }
                .sparkle-9 { width: 2px; height: 2px; top: 35%; left: 10%; animation: sparkle 3.6s ease-in-out infinite 1.8s; }
                .sparkle-10 { width: 4px; height: 4px; top: 55%; left: 90%; animation: sparkle 4.1s ease-in-out infinite 0.3s; }
                .sparkle-11 { width: 3px; height: 3px; top: 25%; left: 45%; animation: sparkle 3.9s ease-in-out infinite 2.2s; }
                .sparkle-12 { width: 2px; height: 2px; top: 75%; left: 30%; animation: sparkle 4.4s ease-in-out infinite 1.6s; }
                .sparkle-13 { width: 3px; height: 3px; top: 40%; left: 75%; animation: sparkle 3.7s ease-in-out infinite 0.9s; }
                .sparkle-14 { width: 4px; height: 4px; top: 65%; left: 55%; animation: sparkle 4.3s ease-in-out infinite 2.8s; }
                .sparkle-15 { width: 2px; height: 2px; top: 85%; left: 18%; animation: sparkle 3.4s ease-in-out infinite 1.4s; }
                .sparkle-16 { width: 3px; height: 3px; top: 12%; left: 92%; animation: sparkle 4.6s ease-in-out infinite 2.1s; }
                .sparkle-17 { width: 4px; height: 4px; top: 48%; left: 25%; animation: sparkle 3.2s ease-in-out infinite 0.6s; }
                .sparkle-18 { width: 2px; height: 2px; top: 58%; left: 82%; animation: sparkle 4.7s ease-in-out infinite 1.9s; }
                .sparkle-19 { width: 3px; height: 3px; top: 22%; left: 35%; animation: sparkle 3.1s ease-in-out infinite 2.4s; }
                .sparkle-20 { width: 4px; height: 4px; top: 72%; left: 68%; animation: sparkle 4.9s ease-in-out infinite 0.7s; }
            `}</style>
            
            {[...Array(20)].map((_, i) => (
                <div key={i} className={`sparkle sparkle-${i + 1}`}></div>
            ))}

            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
                <div className="text-center space-y-8">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-200 bg-white/50 backdrop-blur-sm">
                        <Shield className="w-4 h-4 text-black" />
                        <span className="text-sm font-medium text-gray-900">Enterprise-Grade Security</span>
                    </div>

                    <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight">
                        <span className="block text-black">Visitor</span>
                        <span className="block text-black">Management</span>
                        <span className="block bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent">Reimagined</span>
                    </h1>

                    <p className="max-w-2xl mx-auto text-xl text-gray-600 leading-relaxed">
                        Transform your reception experience with our intelligent visitor management system. 
                        Streamline check-ins, enhance security, and impress every guest.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-8">
                        <button
                            onClick={() => navigate('/register')}
                            className="group px-8 py-4 bg-black text-white rounded-lg font-medium text-lg transition-all duration-300 hover:bg-gray-900 hover:scale-105 flex items-center gap-2 border border-black"
                        >
                            Get Started Free
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                        <button
                            onClick={() => navigate('/login')}
                            className="px-8 py-4 bg-white text-black rounded-lg font-medium text-lg transition-all duration-300 hover:bg-gray-50 border border-gray-200 hover:border-gray-300"
                        >
                            Sign In
                        </button>
                    </div>

                    <div className="flex items-center justify-center gap-8 pt-12 text-sm text-gray-500">
                        <div className="flex items-center gap-2">
                            <Zap className="w-4 h-4" />
                            <span>Instant Setup</span>
                        </div>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <div className="flex items-center gap-2">
                            <Shield className="w-4 h-4" />
                            <span>GDPR Compliant</span>
                        </div>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <div className="flex items-center gap-2">
                            <Users className="w-4 h-4" />
                            <span>24/7 Support</span>
                        </div>
                    </div>
                </div>

                <div className="mt-24 relative">
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent z-10"></div>
                    <div className="rounded-2xl border border-gray-200 overflow-hidden shadow-2xl bg-white p-1">
                        <div className="bg-gray-50 rounded-xl overflow-hidden">
                            <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-200">
                                <div className="w-3 h-3 rounded-full bg-red-500"></div>
                                <div className="w-3 h-3 rounded-full bg-yellow-500"></div>
                                <div className="w-3 h-3 rounded-full bg-green-500"></div>
                            </div>
                            <div className="aspect-video bg-gradient-to-br from-gray-100 to-gray-50 flex items-center justify-center">
                                <div className="text-center space-y-4 p-8">
                                    <div className="w-24 h-24 mx-auto rounded-2xl bg-black/5 backdrop-blur-sm border border-gray-200 flex items-center justify-center">
                                        <Shield className="w-12 h-12 text-black" />
                                    </div>
                                    <p className="text-gray-400 font-medium">Dashboard Preview</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
