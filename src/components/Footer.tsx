'use client';

import React from 'react';
import { Activity, Instagram, Linkedin, Twitter } from 'lucide-react';
import { NAV_LINKS, SITE_CONFIG } from '@/lib/constants';

export const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 pt-20 pb-10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid md:grid-cols-4 gap-12 mb-20">
                    <div className="col-span-2 space-y-6">
                        <div className="flex items-center gap-2">
                            <div className="w-10 h-10 gradient-bg rounded-xl flex items-center justify-center">
                                <Activity className="text-white w-6 h-6" />
                            </div>
                            <span className="text-2xl font-bold tracking-tight text-white">
                                {SITE_CONFIG.name}
                            </span>
                        </div>
                        <p className="max-w-sm text-lg leading-relaxed opacity-70">
                            {SITE_CONFIG.description}
                        </p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <button
                                    key={i}
                                    className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center hover:bg-primary hover:text-white transition-all"
                                >
                                    <Icon size={20} />
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Platform</h4>
                        <ul className="space-y-4">
                            {NAV_LINKS.map(link => (
                                <li key={link.label}>
                                    <a href={link.href} className="hover:text-primary transition-colors">{link.label}</a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    <div>
                        <h4 className="text-white font-bold mb-6">Company</h4>
                        <ul className="space-y-4">
                            <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Cookie Policy</a></li>
                            <li><a href="#" className="hover:text-primary transition-colors">Legal Docs</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-sm opacity-50">
                    <p>© {new Date().getFullYear()} {SITE_CONFIG.companyName}. All rights reserved.</p>
                    <p>{SITE_CONFIG.tagline}</p>
                </div>
            </div>
        </footer>
    );
};
