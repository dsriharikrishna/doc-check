'use client';

import React from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Mail, Phone, MapPin, Send, Instagram, Linkedin, Twitter } from 'lucide-react';
import { motion } from 'framer-motion';
import { CONTACT_CONTENT, SITE_CONFIG } from '@/lib/constants';

const contactSchema = z.object({
    name: z.string().min(2, 'Name is required'),
    email: z.string().email('Invalid email address'),
    phone: z.string().min(10, 'Valid phone number required'),
    hospitalName: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactForm = z.infer<typeof contactSchema>;

export const Contact = () => {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm<ContactForm>({
        resolver: zodResolver(contactSchema),
    });

    const onSubmit = async (data: ContactForm) => {
        await new Promise(resolve => setTimeout(resolve, 2000));
        alert(CONTACT_CONTENT.successMessage);
    };

    return (
        <Section id="contact" title={CONTACT_CONTENT.title} subtitle={CONTACT_CONTENT.subtitle}>
            <div className="grid lg:grid-cols-2 gap-12">
                <div className="space-y-8">
                    <h3 className="text-3xl font-bold mb-6">{CONTACT_CONTENT.infoTitle}</h3>
                    <div className="space-y-6">
                        {[
                            { icon: Phone, label: 'Call Us', value: SITE_CONFIG.contact.phone },
                            { icon: Mail, label: 'Email Us', value: SITE_CONFIG.contact.email },
                            { icon: MapPin, label: 'Visit Us', value: SITE_CONFIG.contact.address },
                        ].map((item, i) => (
                            <div key={i} className="flex gap-4 p-4 rounded-2xl hover:bg-primary/5 transition-colors border border-transparent hover:border-primary/10">
                                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                                    <item.icon className="text-primary w-6 h-6" />
                                </div>
                                <div>
                                    <p className="text-sm text-muted-foreground">{item.label}</p>
                                    <p className="font-bold text-lg">{item.value}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="pt-8">
                        <p className="font-bold mb-4">{CONTACT_CONTENT.followUs}</p>
                        <div className="flex gap-4">
                            {[Twitter, Linkedin, Instagram].map((Icon, i) => (
                                <button key={i} className="w-10 h-10 rounded-full border border-border flex items-center justify-center hover:bg-primary hover:text-white hover:border-primary transition-all">
                                    <Icon size={20} />
                                </button>
                            ))}
                        </div>
                    </div>
                </div>

                <Card className="p-8 md:p-10">
                    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold opacity-70">Full Name</label>
                                <input
                                    {...register('name')}
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all"
                                    placeholder="John Doe"
                                />
                                {errors.name && <p className="text-xs text-red-500">{errors.name.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold opacity-70">Email Address</label>
                                <input
                                    {...register('email')}
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all"
                                    placeholder="john@example.com"
                                />
                                {errors.email && <p className="text-xs text-red-500">{errors.email.message}</p>}
                            </div>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold opacity-70">Phone Number</label>
                                <input
                                    {...register('phone')}
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all"
                                    placeholder="+91 00000 00000"
                                />
                                {errors.phone && <p className="text-xs text-red-500">{errors.phone.message}</p>}
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold opacity-70">Hospital Name (Optional)</label>
                                <input
                                    {...register('hospitalName')}
                                    className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all"
                                    placeholder="City Hospital"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-bold opacity-70">Message</label>
                            <textarea
                                {...register('message')}
                                rows={4}
                                className="w-full bg-slate-50 dark:bg-slate-900 border-none rounded-xl p-4 focus:ring-2 focus:ring-primary transition-all resize-none"
                                placeholder="How can we help you?"
                            />
                            {errors.message && <p className="text-xs text-red-500">{errors.message.message}</p>}
                        </div>

                        <Button
                            type="submit"
                            variant="gradient"
                            className="w-full py-5 text-lg font-bold gap-3"
                            isLoading={isSubmitting}
                        >
                            <Send size={20} />
                            Send Message
                        </Button>
                    </form>
                </Card>
            </div>
        </Section>
    );
};
