"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import { MapPin, Phone, Mail, MessageCircle } from 'lucide-react';

const Contact = () => {
    return (
        <Section id="contact" className="bg-secondary/20 relative">
            {/* Texture Overlay */}
            <div className="absolute inset-0 opacity-5 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] pointer-events-none" />

            <div className="container mx-auto px-4 relative z-10">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold uppercase tracking-widest mb-4 text-sm"
                    >
                        Get In Touch
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-5xl font-bold text-white font-poppins"
                    >
                        Contact Us
                    </motion.h3>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="w-24 h-1 bg-primary mx-auto mt-6"
                    />
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Contact Details */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-10"
                    >
                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                <MapPin size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">Visit Us</h4>
                                <p className="text-gray-400 leading-relaxed">
                                    123, Auto Nagar Main Road,<br />
                                    Chennai, Tamil Nadu - 600001
                                </p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                <Phone size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">Call Us</h4>
                                <p className="text-gray-400 mb-1">+91 98765 43210</p>
                                <p className="text-gray-400">+91 98765 43211</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6 group">
                            <div className="p-4 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                <Mail size={28} />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-white mb-2">Email Us</h4>
                                <p className="text-gray-400">info@sundaramspraypainting.com</p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Map Embed */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="h-[400px] rounded-2xl overflow-hidden border border-primary/30 shadow-2xl grayscale hover:grayscale-0 transition-all duration-500"
                    >
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.0000000000005!2d80.20000000000002!3d13.0!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTPCsDAwJzAwLjAiTiA4MMKwMTInMDAuMCJF!5e0!3m2!1sen!2sin!4v1620000000000!5m2!1sen!2sin"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen
                            loading="lazy"
                        ></iframe>
                    </motion.div>
                </div>
            </div>

            {/* Floating WhatsApp Button */}
            <motion.a
                href="https://wa.me/919791233336"
                target="_blank"
                rel="noopener noreferrer"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="fixed bottom-8 right-8 z-50 bg-[#25D366] text-white p-4 rounded-full shadow-[0_0_20px_rgba(37,211,102,0.4)] hover:shadow-[0_0_30px_rgba(37,211,102,0.6)] transition-all"
            >
                <MessageCircle size={32} fill="white" />
            </motion.a>
        </Section>
    );
};

export default Contact;
