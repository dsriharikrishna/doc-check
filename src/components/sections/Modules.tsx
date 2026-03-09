'use client';

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

import { Section } from '@/components/ui/Section';
import { Card } from '@/components/ui/Card';
import { MODULES } from '@/lib/constants';
import * as Icons from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/Button';

export const Modules = () => {
    return (
        <Section
            id="modules"
            title="Versatile Modules"
            subtitle="Pick and choose the tools you need to build the perfect HMS for your specific medical facility."
            className="bg-slate-50 dark:bg-slate-900/30"
        >
            <div className="relative group">
                <Swiper
                    modules={[Autoplay, Pagination, Navigation]}
                    spaceBetween={30}
                    slidesPerView={1}
                    centeredSlides={false}
                    loop={true}
                    autoplay={{
                        delay: 5000,
                        disableOnInteraction: false,
                    }}
                    pagination={{
                        clickable: true,
                        dynamicBullets: true,
                    }}
                    navigation={true}
                    breakpoints={{
                        640: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                    }}
                    className="pb-16 !px-2"
                >
                    {MODULES.map((module) => {
                        const Icon = (Icons as any)[module.icon] || Icons.HelpCircle;
                        return (
                            <SwiperSlide key={module.id} className="h-auto">
                                <Card className="h-full flex flex-col p-8 border-none bg-white dark:bg-slate-800 shadow-xl group/card">
                                    <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center mb-8 shadow-inner bg-linear-to-br", module.gradient)}>
                                        <Icon className="text-white w-8 h-8" />
                                    </div>

                                    <h3 className="text-2xl font-bold mb-4">{module.name}</h3>
                                    <p className="text-muted-foreground mb-6 line-clamp-2">{module.description}</p>

                                    <ul className="space-y-3 mb-8 flex-grow">
                                        {module.features.map((f, idx) => (
                                            <li key={idx} className="flex items-center gap-3 text-sm">
                                                <Icons.Check className="w-4 h-4 text-secondary shrink-0" />
                                                <span>{f}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <Button variant="ghost" className="w-full justify-between group-hover/card:bg-primary group-hover/card:text-white transition-all">
                                        Explore Module
                                        <Icons.ArrowRight className="w-4 h-4" />
                                    </Button>
                                </Card>
                            </SwiperSlide>
                        );
                    })}
                </Swiper>

                <style jsx global>{`
          .swiper-button-next, .swiper-button-prev {
            @apply text-primary hidden md:flex opacity-0 group-hover:opacity-100 transition-opacity;
          }
          .swiper-pagination-bullet-active {
            @apply bg-primary;
          }
        `}</style>
            </div>
        </Section>
    );
};
