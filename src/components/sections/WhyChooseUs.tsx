'use client';

import React from 'react';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { WHY_CHOOSE_US } from '@/lib/constants';
import { ShieldCheck, Zap, Leaf, Clock, TrendingUp } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = [ShieldCheck, Zap, Leaf, Clock, TrendingUp];

export const WhyChooseUs = () => {
    return (
        <Section
            id="why-us"
            title="Why DocChoice?"
            subtitle="We don't just provide software; we provide a foundation for excellence in healthcare delivery."
            center
        >
            <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
                {WHY_CHOOSE_US.map((item, i) => {
                    const Icon = icons[i] || ShieldCheck;
                    return (
                        <Card
                            key={item.title}
                            delay={i * 0.1}
                            className="text-center group border border-transparent hover:border-primary/20"
                        >
                            <div className="w-12 h-12 rounded-xl bg-primary/5 flex items-center justify-center mx-auto mb-6 group-hover:scale-110 transition-transform">
                                <Icon className="text-primary w-6 h-6" />
                            </div>
                            <h3 className="font-bold mb-3">{item.title}</h3>
                            <p className="text-sm text-muted-foreground leading-relaxed">{item.description}</p>
                        </Card>
                    );
                })}
            </div>
        </Section>
    );
};
