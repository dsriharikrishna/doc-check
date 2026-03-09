'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface CardProps {
    children: React.ReactNode;
    className?: string;
    hoverGlow?: boolean;
    delay?: number;
}

export const Card = ({ children, className, hoverGlow = true, delay = 0 }: CardProps) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            whileHover={hoverGlow ? { y: -10, transition: { duration: 0.3 } } : {}}
            className={cn(
                'glass rounded-2xl p-6 transition-all duration-300',
                hoverGlow && 'hover:shadow-2xl hover:animate-glow',
                className
            )}
        >
            {children}
        </motion.div>
    );
};
