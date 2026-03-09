'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Bell, Calendar, FileText, Smartphone, MessageSquare } from 'lucide-react';
import { PATIENT_PORTAL_CONTENT, SITE_CONFIG } from '@/lib/constants';

export const PatientPortal = () => {
    return (
        <Section
            id="portal"
            title="The Patient Portal"
            subtitle="Bring your patients closer with a seamless digital experience that puts health in their hands."
        >
            <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div className="order-2 lg:order-1 relative flex justify-center">
                    {/* Mobile Mockup */}
                    <div className="relative w-72 h-[580px] bg-slate-900 rounded-[3rem] border-[8px] border-slate-800 shadow-2xl overflow-hidden shadow-primary/20">
                        {/* Notch */}
                        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-6 bg-slate-800 rounded-b-2xl z-20" />

                        {/* Screen Content */}
                        <div className="p-4 pt-10 h-full bg-slate-50 overflow-y-auto hide-scrollbar">
                            <div className="flex justify-between items-center mb-6">
                                <div>
                                    <p className="text-xs text-slate-500">{PATIENT_PORTAL_CONTENT.welcomePrefix}</p>
                                    <p className="font-bold">{PATIENT_PORTAL_CONTENT.demoUser}</p>
                                </div>
                                <div className="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
                                    <img src="https://i.pravatar.cc/100" alt="Profile" />
                                </div>
                            </div>

                            <div className="bg-primary rounded-2xl p-4 text-white mb-6 shadow-lg shadow-primary/30">
                                <p className="text-xs opacity-80 mb-1">Upcoming Appointment</p>
                                <p className="font-bold flex items-center justify-between mb-4">
                                    Dr. Sarah Smith
                                    <Calendar className="w-4 h-4" />
                                </p>
                                <div className="text-xs flex gap-4">
                                    <span>Tomorrow</span>
                                    <span>10:30 AM</span>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 mb-6">
                                {[
                                    { icon: FileText, label: 'Reports', color: 'blue' },
                                    { icon: MessageSquare, label: 'Chat', color: 'teal' },
                                    { icon: Bell, label: 'Alerts', color: 'orange' },
                                    { icon: Smartphone, label: 'Telehealth', color: 'purple' },
                                ].map((item, i) => (
                                    <div key={i} className="bg-white p-3 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center gap-2">
                                        <div className={`w-8 h-8 rounded-lg bg-${item.color}-50 flex items-center justify-center`}>
                                            <item.icon className={`w-4 h-4 text-${item.color}-500`} />
                                        </div>
                                        <span className="text-[10px] font-medium">{item.label}</span>
                                    </div>
                                ))}
                            </div>

                            <p className="font-bold text-sm mb-4">Recent Prescriptions</p>
                            <div className="space-y-3">
                                {[1, 2].map((i) => (
                                    <div key={i} className="flex items-center gap-3 p-3 bg-white border border-slate-100 rounded-xl">
                                        <div className="w-10 h-10 rounded-lg bg-teal-50 flex items-center justify-center">
                                            <FileText className="text-teal-500 w-5 h-5" />
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold">Augmentin 625mg</p>
                                            <p className="text-[10px] text-slate-500">Take twice daily</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Floating UI Dots */}
                    <motion.div
                        animate={{ scale: [1, 1.2, 1] }}
                        transition={{ duration: 3, repeat: Infinity }}
                        className="absolute top-10 right-0 w-12 h-12 bg-primary/20 rounded-full blur-xl"
                    />
                    <motion.div
                        animate={{ scale: [1.2, 1, 1.2] }}
                        transition={{ duration: 4, repeat: Infinity }}
                        className="absolute bottom-10 left-0 w-16 h-16 bg-secondary/20 rounded-full blur-xl"
                    />
                </div>

                <div className="order-1 lg:order-2 space-y-8">
                    <Badge>{PATIENT_PORTAL_CONTENT.badge}</Badge>
                    <h2 className="text-4xl font-bold leading-tight">
                        {PATIENT_PORTAL_CONTENT.title} <br /><span className="gradient-text">{PATIENT_PORTAL_CONTENT.titleAccent}</span>
                    </h2>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        {PATIENT_PORTAL_CONTENT.description}
                    </p>

                    <div className="space-y-4">
                        {PATIENT_PORTAL_CONTENT.features.map((text, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ delay: i * 0.1 }}
                                className="flex items-center gap-4"
                            >
                                <div className="w-6 h-6 rounded-full bg-secondary/10 flex items-center justify-center shrink-0">
                                    <div className="w-2 h-2 rounded-full bg-secondary" />
                                </div>
                                <span className="font-medium">{text}</span>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </Section>
    );
};
