"use client";

import React from 'react';
import { motion } from 'framer-motion';
import Section from './ui/Section';
import MotionCard from './ui/MotionCard';
import Carousel from './ui/Carousel';
import { AnimatePresence } from 'framer-motion';
import { useState } from 'react';

const Gallery = () => {
    const [isCarouselOpen, setIsCarouselOpen] = useState(false);
    const images = [
        {
            src: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?q=80&w=2070&auto=format&fit=crop",
            category: "Restoration",
            title: "Royal Enfield Classic"
        },
        {
            src: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop",
            category: "Custom Paint",
            title: "Harley Davidson Custom"
        },
        {
            src: "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?q=80&w=2070&auto=format&fit=crop",
            category: "Sport",
            title: "Yamaha R15 Matte"
        },
        {
            src: "https://images.unsplash.com/photo-1609630875171-b1321377ee65?q=80&w=2070&auto=format&fit=crop",
            category: "Vintage",
            title: "Vespa Restoration"
        },
        {
            src: "https://images.unsplash.com/photo-1558981806-ec527fa84c3d?q=80&w=2070&auto=format&fit=crop",
            category: "Classic",
            title: "Vintage Java"
        },
        {
            src: "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?q=80&w=1974&auto=format&fit=crop",
            category: "Custom",
            title: "Kawasaki Ninja Green"
        }
    ];

    return (
        <Section id="gallery" className="bg-black">
            <div className="container mx-auto px-4">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-primary font-bold uppercase tracking-widest mb-4 text-sm"
                    >
                        Our Masterpieces
                    </motion.h2>
                    <motion.h3
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.2 }}
                        className="text-3xl md:text-5xl font-bold text-white font-poppins"
                    >
                        Gallery
                    </motion.h3>
                    <motion.div
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.4, duration: 0.8 }}
                        className="w-24 h-1 bg-primary mx-auto mt-6"
                    />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {images.map((image, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                        >
                            <MotionCard
                                src={image.src}
                                category={image.category}
                                title={image.title}
                            />
                        </motion.div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <motion.button
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.6 }}
                        onClick={() => setIsCarouselOpen(true)}
                        className="px-8 py-3 bg-transparent border border-primary text-primary font-bold uppercase tracking-widest hover:bg-primary hover:text-black transition-all duration-300 rounded-sm"
                    >
                        View More
                    </motion.button>
                </div>

                <AnimatePresence>
                    {isCarouselOpen && (
                        <Carousel
                            images={images}
                            onClose={() => setIsCarouselOpen(false)}
                        />
                    )}
                </AnimatePresence>
            </div>
        </Section>
    );
};

export default Gallery;
