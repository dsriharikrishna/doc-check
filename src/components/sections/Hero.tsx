'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { HERO_CONTENT, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Section';
import { fadeIn, heroImageVariant } from '@/lib/animations';
import { CheckCircle2, Play, Activity } from 'lucide-react';

export const Hero = () => {
    return (
        <section className="relative min-h-screen flex items-center pt-20 overflow-hidden">
            {/* Background Animated Shapes */}
            <div className="absolute inset-0 -z-10 overflow-hidden">
                <div className="absolute top-[10%] left-[10%] w-72 h-72 bg-primary/20 rounded-full blur-[100px] animate-pulse" />
                <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-secondary/20 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
            </div>

            <Container className="grid lg:grid-cols-2 gap-12 items-center">
                <motion.div
                    variants={fadeIn('right', 0.2)}
                    initial="hidden"
                    animate="show"
                >
                    <Badge className="mb-6">{HERO_CONTENT.badge}</Badge>
                    <h1 className="text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6">
                        {HERO_CONTENT.headline.split(' ').map((word, i) => (
                            <span key={i} className={i > 3 ? 'gradient-text' : ''}>{word} </span>
                        ))}
                    </h1>
                    <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                        {HERO_CONTENT.subheadline}
                    </p>

                    <div className="flex flex-wrap gap-4 mb-10">
                        {HERO_CONTENT.highlights.map((item, i) => (
                            <div key={i} className="flex items-center gap-2 bg-white/50 dark:bg-slate-900/50 px-3 py-1.5 rounded-lg border border-border">
                                <CheckCircle2 className="w-4 h-4 text-secondary" />
                                <span className="text-sm font-medium">{item}</span>
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                        <Button variant="gradient" size="lg">
                            {HERO_CONTENT.cta}
                        </Button>
                        <Button variant="outline" size="lg" className="gap-3">
                            <Play className="w-5 h-5 fill-primary" />
                            {HERO_CONTENT.videoCta}
                        </Button>
                    </div>
                </motion.div>

                <motion.div
                    variants={heroImageVariant}
                    initial="hidden"
                    animate="show"
                    className="relative"
                >
                    <div className="relative z-10 glass p-4 rounded-3xl shadow-2xl border border-white/40">
                        <img
                            src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=1200"
                            alt="DocChoice SaaS Dashboard"
                            className="rounded-2xl w-full h-auto shadow-inner"
                        />

                        {/* Floating UI Elements */}
                        <motion.div
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                            className="absolute -top-10 -right-10 glass p-4 rounded-2xl shadow-xl border-l-[6px] border-l-primary hidden md:block"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                                    <Activity className="text-primary w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">Patient Inflow</p>
                                    <p className="text-lg font-bold">+24%</p>
                                </div>
                            </div>
                        </motion.div>

                        <motion.div
                            animate={{ y: [0, 15, 0] }}
                            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
                            className="absolute -bottom-10 -left-10 glass p-4 rounded-2xl shadow-xl hidden md:block"
                        >
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-secondary/10 rounded-full flex items-center justify-center">
                                    <Activity className="text-secondary w-5 h-5" />
                                </div>
                                <div>
                                    <p className="text-xs text-muted-foreground">System Status</p>
                                    <p className="text-sm font-bold text-green-500">All Systems Online</p>
                                </div>
                            </div>
                        </motion.div>
                    </div>

                    {/* Background Decorative Rings */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] -z-10">
                        <div className="absolute inset-0 border-2 border-primary/10 rounded-full animate-[spin_20s_linear_infinite]" />
                        <div className="absolute inset-4 border border-secondary/10 rounded-full animate-[spin_15s_linear_infinite_reverse]" />
                    </div>
                </motion.div>
            </Container>
        </section>
    );
};

// Simple Mock for Activity if components aren't loading correctly in preview
const ActivityIcon = () => (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 12h-4l-3 9L9 3l-3 9H2" /></svg>
);
