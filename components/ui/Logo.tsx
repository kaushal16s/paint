"use client";

import React from "react";
import { motion } from "framer-motion";

const Logo = () => {
    return (
        <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative w-10 h-10 flex items-center justify-center">
                {/* Animated Background Glow */}
                <motion.div
                    animate={{
                        rotate: 360,
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 10,
                        repeat: Infinity,
                        ease: "linear",
                    }}
                    className="absolute inset-0 rounded-full bg-gradient-to-tr from-white/20 to-transparent blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                />

                {/* Logo Shape - Detailed Spray Gun */}
                <svg
                    width="40"
                    height="40"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="relative z-10"
                >
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, ease: "easeInOut" }}
                        d="M19 11H5C3.89543 11 3 11.8954 3 13V15C3 16.1046 3.89543 17 5 17H6V20C6 21.1046 6.89543 22 8 22H10C11.1046 22 12 21.1046 12 20V17H19C20.1046 17 21 16.1046 21 15V13C21 11.8954 20.1046 11 19 11Z"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
                        d="M10 7V3"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
                        d="M14 7V5"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                    <motion.path
                        initial={{ pathLength: 0, opacity: 0 }}
                        animate={{ pathLength: 1, opacity: 1 }}
                        transition={{ duration: 1.5, delay: 0.7, ease: "easeInOut" }}
                        d="M6 11V9C6 7.89543 6.89543 7 8 7H16C17.1046 7 18 7.89543 18 9V11"
                        stroke="white"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                </svg>
            </div>

            <div className="flex flex-col">
                <span className="text-xl font-bold tracking-tight text-white leading-none group-hover:text-gray-200 transition-colors">
                    Sundaram
                </span>
                <span className="text-[10px] uppercase tracking-[0.2em] text-gray-400 group-hover:text-white transition-colors">
                    SPRAY PAINTING
                </span>
            </div>
        </div>
    );
};

export default Logo;
