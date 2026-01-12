import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone } from "lucide-react";
import { useState } from "react";

const Footer = () => {
    const [email, setEmail] = useState("");

    const handleNewsletterSubmit = () => {
        if (email.trim()) {
            console.log("Newsletter subscription:", email);
            setEmail("");
            alert("Thank you for subscribing to our newsletter!");
        }
    };

    return (
        <footer className="bg-white border-t border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        <div className="lg:col-span-1">
                            <div className="flex items-center gap-3 mb-6">
                                <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
                                    <span className="text-white font-bold text-sm">VM</span>
                                </div>
                                <span className="text-xl font-bold text-black">VMS</span>
                            </div>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                Modern visitor management system for forward-thinking businesses.
                            </p>
                            <div className="flex gap-4">
                                <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-black transition-colors duration-200 flex items-center justify-center group">
                                    <Twitter className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-black transition-colors duration-200 flex items-center justify-center group">
                                    <Linkedin className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-black transition-colors duration-200 flex items-center justify-center group">
                                    <Facebook className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                                <a href="#" className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-black transition-colors duration-200 flex items-center justify-center group">
                                    <Instagram className="h-4 w-4 text-gray-600 group-hover:text-white transition-colors" />
                                </a>
                            </div>
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-6 text-sm">Product</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#features" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Features
                                    </a>
                                </li>
                                <li>
                                    <a href="#pricing" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Pricing
                                    </a>
                                </li>
                                <li>
                                    <a href="#security" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Security
                                    </a>
                                </li>
                                <li>
                                    <a href="#integrations" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Integrations
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-6 text-sm">Company</h3>
                            <ul className="space-y-3">
                                <li>
                                    <a href="#about" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        About
                                    </a>
                                </li>
                                <li>
                                    <a href="#contact" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Contact
                                    </a>
                                </li>
                                <li>
                                    <a href="#careers" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Careers
                                    </a>
                                </li>
                                <li>
                                    <a href="#blog" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                        Blog
                                    </a>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-black font-semibold mb-6 text-sm">Stay Updated</h3>
                            <p className="text-gray-600 text-sm mb-4">
                                Get the latest updates and news.
                            </p>
                            <div className="space-y-3">
                                <div className="flex">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Enter your email"
                                        className="flex-1 px-4 py-2 bg-white border border-gray-200 rounded-l-lg text-black text-sm focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent"
                                    />
                                    <button
                                        onClick={handleNewsletterSubmit}
                                        className="px-4 py-2 bg-black hover:bg-gray-900 text-white text-sm font-medium rounded-r-lg transition-colors duration-200"
                                    >
                                        Subscribe
                                    </button>
                                </div>
                            </div>

                            <div className="mt-6 space-y-2">
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Mail className="h-4 w-4 mr-2" />
                                    <span>contact@vms.com</span>
                                </div>
                                <div className="flex items-center text-gray-600 text-sm">
                                    <Phone className="h-4 w-4 mr-2" />
                                    <span>+1 (555) 123-4567</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-200 py-8">
                    <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                        <div className="text-gray-600 text-sm">
                            © {new Date().getFullYear()} VMS. All rights reserved.
                        </div>
                        <div className="flex gap-6">
                            <a href="/privacy" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                Privacy
                            </a>
                            <a href="/terms" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                Terms
                            </a>
                            <a href="/cookies" className="text-gray-600 hover:text-black text-sm transition-colors duration-200">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;