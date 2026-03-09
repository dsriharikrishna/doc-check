'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { textVariant } from '@/lib/animations';

interface AnimatedTextProps {
    text: string;
    el?: 'p' | 'h1' | 'h2' | 'h3' | 'h4' | 'span' | 'div';
    className?: string;
    delay?: number;
}

export const AnimatedText = ({ text, el: Tag = 'p', className, delay = 0 }: AnimatedTextProps) => {
    const Component = motion[Tag] as any;

    return (
        <Component
            variants={textVariant(delay)}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className={className}
        >
            {text}
        </Component>
    );
};
