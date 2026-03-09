import React from 'react';
import { cn } from '@/lib/utils';

export const Container = ({ children, className, ...props }: React.HTMLAttributes<HTMLDivElement>) => (
    <div className={cn('max-w-7xl mx-auto px-4 sm:px-6 lg:px-8', className)} {...props}>
        {children}
    </div>
);

interface SectionProps extends React.HTMLAttributes<HTMLElement> {
    title?: string;
    subtitle?: string;
    center?: boolean;
}

export const Section = ({ children, title, subtitle, center, className, ...props }: SectionProps) => (
    <section className={cn('py-20 md:py-32 overflow-hidden', className)} {...props}>
        <Container>
            {(title || subtitle) && (
                <div className={cn('mb-16 max-w-3xl', center && 'mx-auto text-center')}>
                    {title && (
                        <h2 className="text-3xl md:text-5xl font-bold mb-4 tracking-tight">
                            {title}
                            <div className={cn('h-1.5 w-20 gradient-bg rounded-full mt-2', center && 'mx-auto')} />
                        </h2>
                    )}
                    {subtitle && <p className="text-lg text-muted-foreground">{subtitle}</p>}
                </div>
            )}
            {children}
        </Container>
    </section>
);
