import { QrCode, Bell, Shield, BarChart3, Clock, Users, Camera, FileCheck } from 'lucide-react';

const Features = () => {
    const features = [
        {
            icon: QrCode,
            title: 'QR Code Check-In',
            description: 'Contactless visitor registration with secure QR code technology for faster processing.'
        },
        {
            icon: Bell,
            title: 'Real-Time Notifications',
            description: 'Instant alerts to hosts when visitors arrive, ensuring seamless communication.'
        },
        {
            icon: Shield,
            title: 'Advanced Security',
            description: 'Enterprise-grade security with visitor screening, watchlists, and compliance tracking.'
        },
        {
            icon: BarChart3,
            title: 'Analytics Dashboard',
            description: 'Comprehensive insights into visitor patterns, peak times, and operational metrics.'
        },
        {
            icon: Clock,
            title: 'Pre-Registration',
            description: 'Allow visitors to register in advance, reducing wait times and improving experience.'
        },
        {
            icon: Users,
            title: 'Multi-Location Support',
            description: 'Manage multiple sites from a single platform with centralized control.'
        },
        {
            icon: Camera,
            title: 'Photo Capture',
            description: 'Automated photo capture for visitor badges with privacy-compliant storage.'
        },
        {
            icon: FileCheck,
            title: 'Digital Signatures',
            description: 'Paperless visitor agreements with legally binding digital signatures.'
        }
    ];

    return (
        <section className="py-32 bg-black text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            
            <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <div className="inline-block px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-sm mb-6">
                        <span className="text-sm font-medium text-gray-300">Features</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold mb-6">
                        Everything you need.<br />
                        <span className="text-gray-400">Nothing you don't.</span>
                    </h2>
                    <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                        Built for modern businesses. Designed for exceptional visitor experiences.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-px bg-white/5 rounded-2xl overflow-hidden border border-white/10">
                    {features.map((feature, index) => (
                        <div
                            key={index}
                            className="group bg-black p-8 hover:bg-white/5 transition-all duration-300"
                        >
                            <div className="mb-6">
                                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/10 flex items-center justify-center group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300">
                                    <feature.icon className="w-6 h-6 text-white" />
                                </div>
                            </div>
                            <h3 className="text-xl font-semibold mb-3 text-white">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 leading-relaxed text-sm">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;
