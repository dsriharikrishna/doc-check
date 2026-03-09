'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export const useParallax = (speed: number = 0.5) => {
    const elementRef = useRef<any>(null);

    useEffect(() => {
        const el = elementRef.current;
        if (!el) return;

        const ctx = gsap.context(() => {
            gsap.to(el, {
                y: (i, target) => -ScrollTrigger.maxScroll(window) * speed,
                ease: "none",
                scrollTrigger: {
                    trigger: el,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: true
                }
            });
        }, el);

        return () => ctx.revert();
    }, [speed]);

    return elementRef;
};
