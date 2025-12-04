"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Section from './ui/Section';
import { Palette, Award, Clock } from 'lucide-react';

const About = () => {
    const features = [
        { icon: <Palette size={24} />, text: "Fine Color Matching" },
        { icon: <Award size={24} />, text: "Premium Paint Materials" },
        { icon: <Clock size={24} />, text: "Quick Delivery" },
    ];

    return (
        <Section id="about" className="bg-secondary/30 backdrop-blur-sm">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row items-center gap-16">
                    {/* Left: Owner/Workshop Photo */}
                    <motion.div
                        className="w-full md:w-1/2 relative"
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                    >
                        <div className="relative h-[500px] rounded-2xl overflow-hidden border border-primary/20 shadow-[0_0_40px_rgba(0,0,0,0.5)]">
                            <Image
                                src="https://images.unsplash.com/photo-1625047509168-a7026f36de04?q=80&w=2000&auto=format&fit=crop"
                                alt="Workshop Interior"
                                fill
                                className="object-cover grayscale hover:grayscale-0 transition-all duration-700"
                            />
                            {/* Gold Overlay */}
                            <div className="absolute inset-0 bg-primary/10 mix-blend-overlay" />
                        </div>
                        {/* Decorative Gold Frame */}
                        <div className="absolute -top-4 -left-4 w-full h-full border border-primary/30 rounded-2xl -z-10" />
                        <div className="absolute -bottom-4 -right-4 w-full h-full border border-primary/30 rounded-2xl -z-10" />
                    </motion.div>

                    {/* Right: Text Content */}
                    <div className="w-full md:w-1/2">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="text-primary font-bold uppercase tracking-widest mb-4 text-sm"
                        >
                            About Us
                        </motion.h2>
                        <motion.h3
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.2 }}
                            className="text-3xl md:text-5xl font-bold text-white mb-8 font-poppins leading-tight"
                        >
                            Craftsmanship Built Over <span className="text-primary">30 Years</span>
                        </motion.h3>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: 0.4 }}
                            className="text-gray-300 mb-10 leading-relaxed text-lg font-light"
                        >
                            We restore and repaint two-wheelers with unmatched finishing, perfect shade matching, and long-lasting durability. Every bike that enters our workshop is treated as a masterpiece waiting to be revealed.
                        </motion.p>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            {features.map((feature, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ delay: 0.6 + (index * 0.1) }}
                                    className="flex items-center gap-4 group"
                                >
                                    <div className="p-3 rounded-full bg-primary/10 text-primary group-hover:bg-primary group-hover:text-black transition-all duration-300">
                                        {feature.icon}
                                    </div>
                                    <span className="text-gray-200 font-medium group-hover:text-primary transition-colors">{feature.text}</span>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </Section>
    );
};

export default About;
