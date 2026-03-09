'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { BRANDS } from '@/lib/constants';

export const Brands = () => {
    // Duplicate for infinite scroll effect
    const brandsList = [...BRANDS, ...BRANDS, ...BRANDS];

    return (
        <section className="py-12 bg-white/30 dark:bg-slate-900/30 overflow-hidden border-y border-border/50">
            <div className="container mx-auto px-4 mb-8 text-center">
                <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground opacity-70">
                    Trusted by industry leaders
                </p>
            </div>

            <div className="relative flex overflow-hidden group">
                <motion.div
                    animate={{
                        x: ['0%', '-50%'],
                    }}
                    transition={{
                        duration: 30,
                        repeat: Infinity,
                        ease: "linear"
                    }}
                    className="flex whitespace-nowrap"
                >
                    {brandsList.map((brand, i) => (
                        <div
                            key={i}
                            className="flex items-center gap-4 px-12 opacity-50 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-500 cursor-pointer"
                        >
                            <span className="text-3xl filter drop-shadow-sm">{brand.logo}</span>
                            <span className="text-xl font-bold text-slate-700 dark:text-slate-300">
                                {brand.name}
                            </span>
                        </div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};
