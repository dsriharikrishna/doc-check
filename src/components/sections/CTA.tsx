'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { CTA_CONTENT } from '@/lib/constants';

export const CTA = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    return (
        <section className="py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[3rem] gradient-bg p-12 md:p-20 text-center text-white shadow-2xl"
                >
                    {/* Animated Background Particles */}
                    <div className="absolute inset-0 z-0">
                        {mounted && [...Array(10)].map((_, i) => (
                            <motion.div
                                key={i}
                                animate={{
                                    y: [0, -100, 0],
                                    x: [0, Math.random() * 50 - 25, 0],
                                    opacity: [0.1, 0.3, 0.1],
                                }}
                                transition={{
                                    duration: Math.random() * 5 + 5,
                                    repeat: Infinity,
                                    delay: Math.random() * 5,
                                }}
                                className="absolute rounded-full bg-white/20"
                                style={{
                                    width: Math.random() * 100 + 50,
                                    height: Math.random() * 100 + 50,
                                    left: `${Math.random() * 100}%`,
                                    top: `${Math.random() * 100}%`,
                                }}
                            />
                        ))}
                    </div>

                    <div className="relative z-10 max-w-3xl mx-auto">
                        <h2 className="text-4xl md:text-6xl font-extrabold mb-8 leading-tight">
                            {CTA_CONTENT.title}
                        </h2>
                        <p className="text-xl md:text-2xl opacity-90 mb-12 leading-relaxed">
                            {CTA_CONTENT.description}
                        </p>
                        <div className="flex flex-col sm:flex-row justify-center gap-6">
                            <Button variant="ghost" className="bg-white text-primary hover:bg-slate-50 px-10 py-5 text-xl font-bold rounded-2xl shadow-xl">
                                {CTA_CONTENT.primaryCta}
                            </Button>
                            <Button variant="outline" className="border-white text-white hover:bg-white/10 px-10 py-5 text-xl font-bold rounded-2xl">
                                {CTA_CONTENT.secondaryCta}
                            </Button>
                        </div>
                    </div>
                </motion.div>
            </div>
        </section>
    );
};
