'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';
import { Button } from '@/components/ui/Button';
import { Menu, X, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => setIsScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <nav
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 py-4',
                isScrolled ? 'top-2' : ''
            )}
        >
            <div
                className={cn(
                    'max-w-7xl mx-auto transition-all duration-300 rounded-2xl flex items-center justify-between px-6 py-3',
                    isScrolled ? 'glass py-2' : 'bg-transparent'
                )}
            >
                <div className="flex items-center gap-2">
                    <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center shadow-lg">
                        <Activity className="text-white w-6 h-6" />
                    </div>
                    <span className="text-2xl font-bold tracking-tight">
                        {SITE_CONFIG.name.split('').map((char, i) => (
                            i > 2 ? <span key={i} className="gradient-text">{char}</span> : char
                        ))}
                    </span>
                </div>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    {NAV_LINKS.map((link) => (
                        <a
                            key={link.label}
                            href={link.href}
                            className="text-sm font-medium hover:text-primary transition-colors"
                        >
                            {link.label}
                        </a>
                    ))}
                    <Button variant="gradient" size="sm">
                        Portal Login
                    </Button>
                </div>

                {/* Mobile Toggle */}
                <button
                    className="md:hidden p-2 hover:bg-black/5 rounded-lg"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    {isMobileMenuOpen ? <X /> : <Menu />}
                </button>
            </div>

            {/* Mobile Menu */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-20 left-4 right-4 glass rounded-2xl p-6 shadow-2xl z-40"
                    >
                        <div className="flex flex-col gap-4">
                            {NAV_LINKS.map((link) => (
                                <a
                                    key={link.label}
                                    href={link.href}
                                    className="text-lg font-medium p-2 hover:bg-primary/5 rounded-lg"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {link.label}
                                </a>
                            ))}
                            <hr className="border-border" />
                            <Button variant="gradient" className="w-full">
                                Portal Login
                            </Button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};
