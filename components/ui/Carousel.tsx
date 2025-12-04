"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import Image from "next/image";

interface CarouselProps {
    images: { src: string; category: string; title: string }[];
    initialIndex?: number;
    onClose: () => void;
}

const Carousel: React.FC<CarouselProps> = ({ images, initialIndex = 0, onClose }) => {
    const [currentIndex, setCurrentIndex] = useState(initialIndex);
    const [direction, setDirection] = useState(0);

    const slideVariants = {
        enter: (direction: number) => ({
            x: direction > 0 ? 1000 : -1000,
            opacity: 0,
        }),
        center: {
            zIndex: 1,
            x: 0,
            opacity: 1,
        },
        exit: (direction: number) => ({
            zIndex: 0,
            x: direction < 0 ? 1000 : -1000,
            opacity: 0,
        }),
    };

    const swipeConfidenceThreshold = 10000;
    const swipePower = (offset: number, velocity: number) => {
        return Math.abs(offset) * velocity;
    };

    const paginate = (newDirection: number) => {
        setDirection(newDirection);
        let newIndex = currentIndex + newDirection;
        if (newIndex < 0) newIndex = images.length - 1;
        if (newIndex >= images.length) newIndex = 0;
        setCurrentIndex(newIndex);
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md"
        >
            {/* Close Button */}
            <button
                onClick={onClose}
                className="absolute top-6 right-6 z-50 p-2 text-white/70 hover:text-white transition-colors"
            >
                <X size={32} />
            </button>

            {/* Navigation Buttons */}
            <button
                className="absolute left-4 z-40 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors hidden md:block"
                onClick={() => paginate(-1)}
            >
                <ChevronLeft size={24} />
            </button>
            <button
                className="absolute right-4 z-40 p-3 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors hidden md:block"
                onClick={() => paginate(1)}
            >
                <ChevronRight size={24} />
            </button>

            {/* Main Image */}
            <div className="relative w-full h-full max-w-5xl max-h-[80vh] mx-4 flex items-center justify-center overflow-hidden">
                <AnimatePresence initial={false} custom={direction}>
                    <motion.div
                        key={currentIndex}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{
                            x: { type: "spring", stiffness: 300, damping: 30 },
                            opacity: { duration: 0.2 },
                        }}
                        drag="x"
                        dragConstraints={{ left: 0, right: 0 }}
                        dragElastic={1}
                        onDragEnd={(e, { offset, velocity }) => {
                            const swipe = swipePower(offset.x, velocity.x);

                            if (swipe < -swipeConfidenceThreshold) {
                                paginate(1);
                            } else if (swipe > swipeConfidenceThreshold) {
                                paginate(-1);
                            }
                        }}
                        className="absolute w-full h-full flex flex-col items-center justify-center"
                    >
                        <div className="relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-white/10">
                            <Image
                                src={images[currentIndex].src}
                                alt={images[currentIndex].title}
                                fill
                                className="object-contain"
                                priority
                            />
                            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-8 text-center">
                                <p className="text-primary font-bold uppercase tracking-widest text-sm mb-2">
                                    {images[currentIndex].category}
                                </p>
                                <h3 className="text-2xl md:text-3xl font-bold text-white font-poppins">
                                    {images[currentIndex].title}
                                </h3>
                            </div>
                        </div>
                    </motion.div>
                </AnimatePresence>
            </div>

            {/* Pagination Dots */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-3 z-40">
                {images.map((_, index) => (
                    <button
                        key={index}
                        onClick={() => {
                            setDirection(index > currentIndex ? 1 : -1);
                            setCurrentIndex(index);
                        }}
                        className="relative h-3 w-3 rounded-full focus:outline-none"
                    >
                        {index === currentIndex && (
                            <motion.div
                                layoutId="pagination-dot"
                                className="absolute inset-0 bg-primary rounded-full"
                                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                            />
                        )}
                        <div
                            className={`absolute inset-0 rounded-full ${index === currentIndex ? "" : "bg-white/30 hover:bg-white/50"
                                } transition-colors`}
                        />
                    </button>
                ))}
            </div>
        </motion.div>
    );
};

export default Carousel;
