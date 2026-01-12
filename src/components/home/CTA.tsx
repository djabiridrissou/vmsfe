import { ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const CTA = () => {
    const navigate = useNavigate();

    const benefits = [
        'Free 30-day trial',
        'No credit card required',
        'Setup in under 5 minutes',
        '24/7 customer support'
    ];

    return (
        <section className="py-32 bg-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-5"></div>
            <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-white rounded-full mix-blend-overlay filter blur-3xl opacity-5"></div>

            <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-8">
                    <span className="text-sm font-medium text-gray-300">Get Started Today</span>
                </div>

                <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold mb-6">
                    Ready to transform your
                    <br />
                    <span className="bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                        visitor experience?
                    </span>
                </h2>

                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
                    Join thousands of companies using VMS to create exceptional first impressions 
                    and enhance security.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
                    <button
                        onClick={() => navigate('/register')}
                        className="group px-8 py-4 bg-white text-black rounded-lg font-medium text-lg transition-all duration-300 hover:bg-gray-100 flex items-center justify-center gap-2"
                    >
                        Start Free Trial
                        <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </button>
                    <button
                        onClick={() => navigate('/login')}
                        className="px-8 py-4 bg-white/10 text-white rounded-lg font-medium text-lg transition-all duration-300 hover:bg-white/20 border border-white/10"
                    >
                        Schedule Demo
                    </button>
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {benefits.map((benefit, index) => (
                        <div
                            key={index}
                            className="flex items-center justify-center gap-2 text-sm text-gray-400"
                        >
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span>{benefit}</span>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default CTA;
