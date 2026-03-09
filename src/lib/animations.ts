import { Variants } from 'framer-motion';

export const fadeIn = (direction: 'up' | 'down' | 'left' | 'right', delay: number = 0): Variants => ({
    hidden: {
        y: direction === 'up' ? 40 : direction === 'down' ? -40 : 0,
        x: direction === 'left' ? 40 : direction === 'right' ? -40 : 0,
        opacity: 0,
    },
    show: {
        y: 0,
        x: 0,
        opacity: 1,
        transition: {
            type: 'tween' as const,
            duration: 0.8,
            delay: delay,
            ease: [0.25, 0.25, 0.25, 0.75],
        },
    },
});

export const staggerContainer = (staggerChildren: number, delayChildren: number = 0): Variants => ({
    hidden: {},
    show: {
        transition: {
            staggerChildren,
            delayChildren,
        },
    },
});

export const textVariant = (delay: number): Variants => ({
    hidden: {
        y: 50,
        opacity: 0,
    },
    show: {
        y: 0,
        opacity: 1,
        transition: {
            type: 'spring' as const,
            duration: 1.25,
            delay,
        },
    },
});

export const heroImageVariant: Variants = {
    hidden: { scale: 0.8, opacity: 0 },
    show: {
        scale: 1,
        opacity: 1,
        transition: {
            type: 'spring' as const,
            duration: 2,
            delay: 0.5,
            bounce: 0.3,
        },
    },
};
