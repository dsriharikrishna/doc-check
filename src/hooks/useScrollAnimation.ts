'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useScrollAnimation = (options: any = {}) => {
    const elementRef = useRef<any>(null);

    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            gsap.from(el, {
                opacity: 0,
                y: 50,
                duration: 1,
                scrollTrigger: {
                    trigger: el,
                    start: 'top 80%',
                    toggleActions: 'play none none reverse',
                    ...(options?.scrollTrigger || {}),
                },
                ...(options || {}),
            });
        }, el);

        return () => ctx.revert();
    }, [options]);

    return elementRef;
};
