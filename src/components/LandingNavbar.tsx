import { useNavigate } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';

const LandingNavbar = () => {
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 10);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
            isScrolled 
                ? 'bg-white/70 backdrop-blur-xl border-b border-gray-200/50 shadow-sm' 
                : 'bg-transparent'
        }`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    <div 
                        className="flex items-center gap-3 cursor-pointer"
                        onClick={() => navigate('/')}
                    >
                        <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                            <span className="text-white font-bold text-sm">VM</span>
                        </div>
                        <span className="text-xl font-bold text-black">VMS</span>
                    </div>

                    <div className="hidden md:flex items-center gap-8">
                        <a href="#features" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            Features
                        </a>
                        <a href="#how-it-works" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            How it works
                        </a>
                        <a href="#testimonials" className="text-sm font-medium text-gray-600 hover:text-black transition-colors">
                            Testimonials
                        </a>
                    </div>

                    <div className="hidden md:flex items-center gap-4">
                        <button
                            onClick={() => navigate('/login')}
                            className="px-4 py-2 text-sm font-medium text-gray-700 hover:text-black transition-colors"
                        >
                            Sign in
                        </button>
                        <button
                            onClick={() => navigate('/register')}
                            className="px-4 py-2 bg-black text-white rounded-lg text-sm font-medium hover:bg-gray-900 transition-colors"
                        >
                            Get started
                        </button>
                    </div>

                    <button
                        className="md:hidden p-2"
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                    >
                        {mobileMenuOpen ? (
                            <X className="w-6 h-6 text-black" />
                        ) : (
                            <Menu className="w-6 h-6 text-black" />
                        )}
                    </button>
                </div>
            </div>

            {mobileMenuOpen && (
                <div className={`md:hidden border-t transition-all duration-300 ${
                    isScrolled 
                        ? 'bg-white/70 backdrop-blur-xl border-gray-200/50' 
                        : 'bg-white/90 backdrop-blur-md border-gray-200'
                }`}>
                    <div className="px-4 py-6 space-y-4">
                        <a href="#features" className="block text-base font-medium text-gray-600 hover:text-black">
                            Features
                        </a>
                        <a href="#how-it-works" className="block text-base font-medium text-gray-600 hover:text-black">
                            How it works
                        </a>
                        <a href="#testimonials" className="block text-base font-medium text-gray-600 hover:text-black">
                            Testimonials
                        </a>
                        <div className="pt-4 space-y-3">
                            <button
                                onClick={() => navigate('/login')}
                                className="w-full px-4 py-2 text-base font-medium text-gray-700 border border-gray-200 rounded-lg hover:bg-gray-50"
                            >
                                Sign in
                            </button>
                            <button
                                onClick={() => navigate('/register')}
                                className="w-full px-4 py-2 bg-black text-white rounded-lg text-base font-medium hover:bg-gray-900"
                            >
                                Get started
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default LandingNavbar;
