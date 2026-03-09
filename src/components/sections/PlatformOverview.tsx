'use client';

import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { FEATURES } from '@/lib/constants';
import { Card } from '@/components/ui/Card';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';

const TiltCard = ({ feature, index }: { feature: any; index: number }) => {
    const x = useMotionValue(0);
    const y = useMotionValue(0);

    const mouseXSpring = useSpring(x);
    const mouseYSpring = useSpring(y);

    const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ['10deg', '-10deg']);
    const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ['-10deg', '10deg']);

    const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
        const rect = e.currentTarget.getBoundingClientRect();
        const width = rect.width;
        const height = rect.height;
        const mouseX = e.clientX - rect.left;
        const mouseY = e.clientY - rect.top;

        const xPct = mouseX / width - 0.5;
        const yPct = mouseY / height - 0.5;

        x.set(xPct);
        y.set(yPct);
    };

    const handleMouseLeave = () => {
        x.set(0);
        y.set(0);
    };

    const IconComponent = (Icons as any)[feature.icon] || Icons.HelpCircle;

    return (
        <motion.div
            style={{ rotateX, rotateY, transformStyle: 'preserve-3d' }}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            className="relative group"
        >
            <Card
                delay={index * 0.1}
                className={cn(
                    "relative h-full overflow-hidden border-t-4",
                    feature.gradient.replace('from-', 'border-t-').split(' ')[0]
                )}
            >
                <div style={{ transform: 'translateZ(50px)' }} className="relative z-10 transition-transform duration-300">
                    <div className={cn("w-14 h-14 rounded-2xl flex items-center justify-center mb-6 shadow-lg bg-linear-to-br", feature.gradient)}>
                        <IconComponent className="text-white w-7 h-7" />
                    </div>
                    <h3 className="text-2xl font-bold mb-3">{feature.title}</h3>
                    <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>

                {/* Animated Background Pulse */}
                <div className={cn("absolute -bottom-10 -right-10 w-32 h-32 blur-3xl opacity-10 group-hover:opacity-30 transition-opacity bg-linear-to-br", feature.gradient)} />
            </Card>
        </motion.div>
    );
};

export const PlatformOverview = () => {
    return (
        <Section
            id="platform"
            title="The Platform Roadmap"
            subtitle="A comprehensive ecosystem built to handle every aspect of your healthcare facility's digital journey."
            center
        >
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                {FEATURES.map((feature, index) => (
                    <TiltCard key={feature.title} feature={feature} index={index} />
                ))}
            </div>
        </Section>
    );
};
