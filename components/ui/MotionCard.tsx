"use client";

import React from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "framer-motion";
import Image from "next/image";

interface MotionCardProps {
    src: string;
    category: string;
    title: string;
}

const MotionCard: React.FC<MotionCardProps> = ({ src, category, title }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseX = useSpring(x, { stiffness: 500, damping: 100 });
    const mouseY = useSpring(y, { stiffness: 500, damping: 100 });

    function onMouseMove({ currentTarget, clientX, clientY }: React.MouseEvent) {
        const { left, top } = currentTarget.getBoundingClientRect();
        mouseX.set(clientX - left);
        mouseY.set(clientY - top);
    }

    const maskImage = useMotionTemplate`radial-gradient(240px at ${mouseX}px ${mouseY}px, white, transparent)`;
    const style = { maskImage, WebkitMaskImage: maskImage };

    return (
        <div
            onMouseMove={onMouseMove}
            className="group relative h-80 w-full overflow-hidden rounded-xl border border-white/10 bg-secondary/40 backdrop-blur-sm transition-all hover:scale-[1.02] hover:shadow-[0_0_30px_rgba(255,255,255,0.1)]"
        >
            {/* Background Image */}
            <div className="absolute inset-0 h-full w-full">
                <Image
                    src={src}
                    alt={title}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent" />
            </div>

            {/* Glow Effect */}
            <motion.div
                className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                style={style}
            />

            {/* Content */}
            <div className="absolute bottom-0 left-0 w-full p-6 z-20 translate-y-4 transition-transform duration-300 group-hover:translate-y-0">
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-white/70">
                    {category}
                </p>
                <h3 className="text-2xl font-bold text-white font-poppins group-hover:text-white transition-colors">
                    {title}
                </h3>
                <div className="w-12 h-1 bg-white mt-4 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-left" />
            </div>

            {/* Border Glow */}
            <div className="absolute inset-0 z-0 pointer-events-none border border-white/5 group-hover:border-white/30 rounded-xl transition-colors duration-300" />
        </div>
    );
};

export default MotionCard;
