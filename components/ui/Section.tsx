"use client";

import React from 'react';
import { motion } from 'framer-motion';

interface SectionProps {
    id?: string;
    className?: string;
    children: React.ReactNode;
    delay?: number;
}

const Section: React.FC<SectionProps> = ({ id, className = '', children, delay = 0 }) => {
    return (
        <motion.section
            id={id}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay, ease: "easeOut" }}
            className={`py-20 md:py-32 relative overflow-hidden ${className}`}
        >
            {children}
        </motion.section>
    );
};

export default Section;
