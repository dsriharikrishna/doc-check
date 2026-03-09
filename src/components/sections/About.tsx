'use client';

import React, { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { COUNTERS } from '@/lib/constants';
import { fadeIn } from '@/lib/animations';
import { Layout, Target, Eye } from 'lucide-react';

const Counter = ({ value, suffix = '', label }: { value: number; suffix?: string; label: string }) => {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let start = 0;
        const end = value;
        if (start === end) return;

        let totalMiliseconds = 2000;
        let incrementTime = (totalMiliseconds / end) > 10 ? (totalMiliseconds / end) : 10;

        let timer = setInterval(() => {
            start += Math.ceil(end / 100);
            if (start >= end) {
                setCount(end);
                clearInterval(timer);
            } else {
                setCount(start);
            }
        }, incrementTime);

        return () => clearInterval(timer);
    }, [value]);

    return (
        <div className="text-center">
            <h3 className="text-4xl md:text-5xl font-extrabold gradient-text mb-2">
                {count}{suffix}
            </h3>
            <p className="text-muted-foreground font-medium uppercase tracking-wider text-sm">{label}</p>
        </div>
    );
};

export const About = () => {
    return (
        <Section id="about" title="Pioneering Digital Health" subtitle="Moka Softwares Pvt Ltd presents DocChoice - a revolutionary HMS designed for the modern era.">
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <motion.div
                    variants={fadeIn('right', 0.2)}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="space-y-8"
                >
                    <div className="prose prose-slate dark:prose-invert">
                        <p className="text-xl leading-relaxed text-muted-foreground">
                            Our mission is to empower healthcare providers with intuitive, scalable, and secure technology that streamlines operations and enhances patient care.
                        </p>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-6">
                        <Card className="border-l-4 border-l-primary bg-primary/5">
                            <div className="flex items-center gap-3 mb-4">
                                <Target className="text-primary w-6 h-6" />
                                <h4 className="font-bold text-lg">Our Mission</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">To digitize healthcare workflows globally, making data accessible and actionable for better outcomes.</p>
                        </Card>
                        <Card className="border-l-4 border-l-secondary bg-secondary/5">
                            <div className="flex items-center gap-3 mb-4">
                                <Eye className="text-secondary w-6 h-6" />
                                <h4 className="font-bold text-lg">Our Vision</h4>
                            </div>
                            <p className="text-sm text-muted-foreground">To become the backbone of modern digital hospitals through innovation and user-centric design.</p>
                        </Card>
                    </div>
                </motion.div>

                <div className="relative">
                    <div className="grid grid-cols-2 gap-4">
                        <motion.div
                            style={{ y: -20 }}
                            className="space-y-4"
                        >
                            <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800" alt="Hospital Management" className="rounded-2xl shadow-lg h-64 object-cover w-full" />
                            <div className="glass p-6 rounded-2xl">
                                <Counter value={COUNTERS[0].value} suffix={COUNTERS[0].suffix} label={COUNTERS[0].label} />
                            </div>
                        </motion.div>
                        <motion.div
                            style={{ y: 20 }}
                            className="space-y-4"
                        >
                            <div className="glass p-6 rounded-2xl">
                                <Counter value={COUNTERS[1].value} suffix={COUNTERS[1].suffix} label={COUNTERS[1].label} />
                            </div>
                            <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=800" alt="Healthcare Professionals" className="rounded-2xl shadow-lg h-64 object-cover w-full" />
                        </motion.div>
                    </div>

                    {/* Central Stats Overlay */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass p-8 rounded-full shadow-2xl border-4 border-white/50 w-48 h-48 flex items-center justify-center text-center">
                        <Counter value={COUNTERS[2].value} suffix={COUNTERS[2].suffix} label={COUNTERS[2].label} />
                    </div>
                </div>
            </div>
        </Section>
    );
};
