import { UserPlus, QrCode, Bell, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            number: '01',
            icon: UserPlus,
            title: 'Visitor Arrives',
            description: 'Guests check in via tablet kiosk, mobile app, or reception desk with a simple, intuitive interface.'
        },
        {
            number: '02',
            icon: QrCode,
            title: 'Quick Registration',
            description: 'Capture essential details, photo, and digital signature. Pre-registered visitors skip directly to check-in.'
        },
        {
            number: '03',
            icon: Bell,
            title: 'Host Notified',
            description: 'Instant notification sent to the host via email, SMS, or in-app alert with visitor details.'
        },
        {
            number: '04',
            icon: CheckCircle,
            title: 'Seamless Access',
            description: 'Visitor receives badge and access permissions. All data logged for security and compliance.'
        }
    ];

    return (
        <section className="py-32 bg-white relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-20">
                    <div className="inline-block px-4 py-2 rounded-full border border-gray-200 bg-gray-50 mb-6">
                        <span className="text-sm font-medium text-gray-900">How It Works</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold mb-6 text-black">
                        Simple. Fast. Secure.
                    </h2>
                    <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                        From arrival to departure, our system handles every step of the visitor journey.
                    </p>
                </div>

                <div className="relative">
                    <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-200 to-transparent hidden lg:block"></div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-4">
                        {steps.map((step, index) => (
                            <div key={index} className="relative">
                                <div className="relative bg-white border border-gray-200 rounded-2xl p-8 hover:border-gray-300 transition-all duration-300 hover:shadow-lg group">
                                    <div className="absolute -top-4 -right-4 w-16 h-16 rounded-2xl bg-black text-white flex items-center justify-center font-bold text-xl border-4 border-white">
                                        {step.number}
                                    </div>

                                    <div className="mb-6">
                                        <div className="w-14 h-14 rounded-xl bg-gray-50 border border-gray-200 flex items-center justify-center group-hover:bg-black group-hover:border-black transition-all duration-300">
                                            <step.icon className="w-7 h-7 text-black group-hover:text-white transition-colors duration-300" />
                                        </div>
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4 text-black">
                                        {step.title}
                                    </h3>
                                    <p className="text-gray-600 leading-relaxed">
                                        {step.description}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
