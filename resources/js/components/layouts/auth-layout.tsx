import { Head } from '@inertiajs/react';
import { Layers } from 'lucide-react';
import type { ReactNode } from 'react';

import { FlashToasts } from '../flash-toasts';
import { Card } from '../ui/card';

interface AuthLayoutProps {
    title: string;
    description?: string;
    children: ReactNode;
}

export function AuthLayout({ title, description, children }: AuthLayoutProps) {
    return (
        <>
            <Head title={title} />
            <FlashToasts />

            <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-10">
                <div className="mb-6 flex items-center gap-2.5 text-text-primary">
                    <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                        <Layers size={18} strokeWidth={1.75} />
                    </span>
                    <span className="text-base font-semibold tracking-tight">ItemFlow</span>
                </div>

                <Card className="w-full max-w-md p-6 sm:p-8">
                    <div className="mb-6 flex flex-col gap-1.5">
                        <h1 className="text-2xl font-semibold tracking-tight text-text-primary">{title}</h1>
                        {description ? <p className="text-sm text-text-secondary">{description}</p> : null}
                    </div>

                    {children}
                </Card>
            </div>
        </>
    );
}
