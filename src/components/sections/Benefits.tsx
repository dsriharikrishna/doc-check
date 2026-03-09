'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { BENEFITS } from '@/lib/constants';
import { CheckCircle2, TrendingUp, Users, Building2 } from 'lucide-react';

const icons = {
    Doctors: TrendingUp,
    Hospitals: Building2,
    Patients: Users,
};

export const Benefits = () => {
    return (
        <Section
            id="benefits"
            title="Benefits for Everyone"
            subtitle="Digital transformation that delivers value to every stakeholder in the medical ecosystem."
            className="bg-slate-50 dark:bg-slate-900/30"
        >
            <div className="grid lg:grid-cols-3 gap-8">
                {BENEFITS.map((benefit, i) => {
                    const Icon = (icons as any)[benefit.target];
                    return (
                        <Card key={benefit.target} delay={i * 0.1} className="relative overflow-hidden flex flex-col pt-12">
                            <div className="absolute top-0 right-0 p-6 opacity-5">
                                <Icon size={120} />
                            </div>

                            <div className="mb-8">
                                <h3 className="text-2xl font-bold flex items-center gap-3 mb-2">
                                    <Icon className="text-primary" />
                                    For {benefit.target}
                                </h3>
                                <div className="h-1 w-12 gradient-bg rounded-full" />
                            </div>

                            <ul className="space-y-4 mb-10 flex-grow">
                                {benefit.items.map((item, idx) => (
                                    <li key={idx} className="flex items-center gap-3">
                                        <CheckCircle2 className="w-5 h-5 text-secondary shrink-0" />
                                        <span className="text-muted-foreground font-medium">{item}</span>
                                    </li>
                                ))}
                            </ul>

                            <div className="mt-auto p-6 bg-primary/5 rounded-2xl border border-primary/10 text-center">
                                <p className="text-3xl font-bold gradient-text">{benefit.stat}</p>
                                <p className="text-xs uppercase tracking-widest font-bold text-muted-foreground mt-1">
                                    {benefit.statLabel}
                                </p>
                            </div>
                        </Card>
                    );
                })}
            </div>
        </Section>
    );
};
