import { TrendingUp, Users, Building2, Clock } from 'lucide-react';

const Stats = () => {
    const stats = [
        {
            icon: Users,
            value: '500K+',
            label: 'Visitors Processed',
            change: '+32%'
        },
        {
            icon: Building2,
            value: '1,200+',
            label: 'Companies Trust Us',
            change: '+18%'
        },
        {
            icon: Clock,
            value: '45s',
            label: 'Average Check-in Time',
            change: '-60%'
        },
        {
            icon: TrendingUp,
            value: '99.9%',
            label: 'System Uptime',
            change: 'SLA'
        }
    ];

    const testimonials = [
        {
            quote: "VMS transformed our reception. Check-ins are now instant, and our security has never been better.",
            author: "Sarah Chen",
            role: "Operations Director",
            company: "TechCorp Global"
        },
        {
            quote: "The analytics feature helped us optimize our staffing. We reduced wait times by 60% in the first month.",
            author: "Michael Roberts",
            role: "Facilities Manager",
            company: "Innovation Hub"
        },
        {
            quote: "Finally, a visitor management system that's both powerful and incredibly easy to use. Our team loves it.",
            author: "Emma Thompson",
            role: "Head of Security",
            company: "Enterprise Solutions"
        }
    ];

    return (
        <section className="py-32 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
                    {stats.map((stat, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg group"
                        >
                            <div className="mb-4">
                                <div className="w-12 h-12 rounded-xl bg-black/5 flex items-center justify-center group-hover:bg-black group-hover:scale-110 transition-all duration-300">
                                    <stat.icon className="w-6 h-6 text-black group-hover:text-white transition-colors duration-300" />
                                </div>
                            </div>
                            <div className="text-4xl font-bold text-black mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600 mb-2">
                                {stat.label}
                            </div>
                            <div className="text-xs font-medium text-green-600 flex items-center gap-1">
                                <TrendingUp className="w-3 h-3" />
                                {stat.change}
                            </div>
                        </div>
                    ))}
                </div>

                <div className="text-center mb-16">
                    <div className="inline-block px-4 py-2 rounded-full border border-gray-200 bg-white mb-6">
                        <span className="text-sm font-medium text-gray-900">Testimonials</span>
                    </div>
                    <h2 className="text-5xl md:text-6xl font-bold mb-6 text-black">
                        Trusted by industry leaders
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {testimonials.map((testimonial, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-2xl p-8 border border-gray-200 hover:border-gray-300 transition-all duration-300 hover:shadow-lg"
                        >
                            <div className="mb-6">
                                <svg className="w-8 h-8 text-gray-300" fill="currentColor" viewBox="0 0 24 24">
                                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                                </svg>
                            </div>
                            <p className="text-gray-900 mb-6 leading-relaxed">
                                "{testimonial.quote}"
                            </p>
                            <div className="pt-6 border-t border-gray-200">
                                <div className="font-semibold text-black">
                                    {testimonial.author}
                                </div>
                                <div className="text-sm text-gray-600">
                                    {testimonial.role}
                                </div>
                                <div className="text-sm text-gray-400">
                                    {testimonial.company}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Stats;
