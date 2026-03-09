'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
    variant?: 'primary' | 'outline' | 'gradient' | 'ghost';
    size?: 'sm' | 'md' | 'lg' | 'icon';
    isLoading?: boolean;
}

export const Button = ({
    children,
    className,
    variant = 'primary',
    size = 'md',
    isLoading,
    ...props
}: ButtonProps) => {
    const variants = {
        primary: 'bg-primary text-white hover:bg-primary/90 shadow-md',
        outline: 'border-2 border-primary text-primary hover:bg-primary/5',
        gradient: 'gradient-bg text-white shadow-lg hover:brightness-110',
        ghost: 'hover:bg-accent hover:text-accent-foreground',
    };

    const sizes = {
        sm: 'px-4 py-2 text-sm',
        md: 'px-6 py-3',
        lg: 'px-8 py-4 text-lg font-semibold',
        icon: 'p-3 rounded-full',
    };

    return (
        <motion.button
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            className={cn(
                'relative overflow-hidden rounded-xl transition-all duration-300 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed',
                variants[variant],
                sizes[size],
                className
            )}
            {...(props as any)}
        >
            {isLoading ? (
                <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
            ) : (
                children
            )}
            <div className="absolute inset-0 pointer-events-none bg-white opacity-0 hover:opacity-10 transition-opacity duration-300" />
        </motion.button>
    );
};
