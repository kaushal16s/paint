"use client";

import React from 'react';
import Link from 'next/link';
import { Facebook, Instagram, Twitter, ArrowRight } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-black border-t border-primary/20 pt-20 pb-10">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
                    {/* Column 1: Overview */}
                    <div className="space-y-6">
                        <h3 className="text-2xl font-bold text-white font-poppins">
                            Sundaram<span className="text-primary">.</span>
                        </h3>
                        <p className="text-gray-400 leading-relaxed">
                            Transforming two-wheelers into masterpieces since 1998. We specialize in premium painting, restoration, and custom designs with factory-grade finish.
                        </p>
                        <div className="flex gap-4">
                            {[Facebook, Instagram, Twitter].map((Icon, i) => (
                                <a
                                    key={i}
                                    href="#"
                                    className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-gray-400 hover:bg-primary hover:text-black transition-all duration-300"
                                >
                                    <Icon size={20} />
                                </a>
                            ))}
                        </div>
                    </div>

                    {/* Column 2: Services (Links) */}
                    <div className="space-y-6 md:pl-12 border-l-0 md:border-l border-primary/10">
                        <h4 className="text-lg font-bold text-white uppercase tracking-wider">Services</h4>
                        <ul className="space-y-4">
                            {['Full Body Painting', 'Scratch Removal', 'Custom Stickering', 'Restoration'].map((item, i) => (
                                <li key={i}>
                                    <Link href="#contact" className="text-gray-400 hover:text-primary flex items-center gap-2 transition-colors group">
                                        <ArrowRight size={14} className="text-primary/50 group-hover:translate-x-1 transition-transform" />
                                        {item}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Column 3: Contact */}
                    <div className="space-y-6 md:pl-12 border-l-0 md:border-l border-primary/10">
                        <h4 className="text-lg font-bold text-white uppercase tracking-wider">Contact</h4>
                        <ul className="space-y-4 text-gray-400">
                            <li className="flex flex-col">
                                <span className="text-primary text-sm font-semibold mb-1">Address</span>
                                123, Auto Nagar, Chennai - 600001
                            </li>
                            <li className="flex flex-col">
                                <span className="text-primary text-sm font-semibold mb-1">Phone</span>
                                +91 98765 43210
                            </li>
                            <li className="flex flex-col">
                                <span className="text-primary text-sm font-semibold mb-1">Email</span>
                                info@sundaramspraypainting.com
                            </li>
                        </ul>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Sundaram Spray Painting. All rights reserved.</p>
                    <div className="flex gap-6">
                        <Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link>
                        <Link href="#" className="hover:text-primary transition-colors">Terms of Service</Link>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
