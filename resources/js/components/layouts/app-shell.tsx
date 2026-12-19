import { Head, Link, usePage } from '@inertiajs/react';
import { Layers, LogOut, Menu, Package, X } from 'lucide-react';
import { useEffect, useState, type ReactNode } from 'react';

import { cn } from '../../lib/utils';
import type { SharedProps } from '../../types/shared-props';
import { FlashToasts } from '../flash-toasts';

interface AppShellProps {
    title: string;
    children: ReactNode;
}

export function AppShell({ title, children }: AppShellProps) {
    const page = usePage();
    const user = (page.props.auth as SharedProps['auth'] | undefined)?.user ?? null;
    const url = page.url;
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        if (!mobileOpen) {
            return;
        }

        function closeOnEscape(event: KeyboardEvent) {
            if (event.key === 'Escape') {
                setMobileOpen(false);
            }
        }

        document.addEventListener('keydown', closeOnEscape);
        document.body.style.overflow = 'hidden';

        return () => {
            document.removeEventListener('keydown', closeOnEscape);
            document.body.style.overflow = '';
        };
    }, [mobileOpen]);

    const navItems = [{ href: '/items', label: 'Items', icon: Package, active: url.startsWith('/items') }];

    const sidebar = (
        <div className="flex h-full flex-col gap-6 p-4">
            <div className="flex items-center gap-2.5 px-2 py-1">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Layers size={16} strokeWidth={1.75} />
                </span>
                <span className="text-sm font-semibold tracking-tight text-text-primary">ItemFlow</span>
            </div>

            <nav className="flex flex-1 flex-col gap-1" aria-label="Main navigation">
                {navItems.map((item) => {
                    const Icon = item.icon;

                    return (
                        <Link
                            key={item.href}
                            href={item.href}
                            onClick={() => setMobileOpen(false)}
                            className={cn(
                                'flex h-10 items-center gap-2.5 rounded-lg px-3 text-sm font-medium transition-colors duration-150',
                                item.active
                                    ? 'bg-surface-muted text-text-primary'
                                    : 'text-text-secondary hover:bg-surface-muted hover:text-text-primary',
                            )}
                        >
                            <Icon size={16} strokeWidth={1.75} />
                            {item.label}
                        </Link>
                    );
                })}
            </nav>

            <div className="border-t border-border pt-4">
                {user ? (
                    <div className="mb-3 flex items-center gap-3 px-1">
                        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-surface-muted text-xs font-semibold text-text-primary">
                            {user.name.slice(0, 1).toUpperCase()}
                        </span>
                        <div className="min-w-0">
                            <p className="truncate text-sm font-medium text-text-primary">{user.name}</p>
                            <p className="truncate text-xs text-text-secondary">{user.email}</p>
                        </div>
                    </div>
                ) : null}

                <Link
                    href="/logout"
                    method="post"
                    as="button"
                    className="flex h-10 w-full items-center gap-2.5 rounded-lg px-3 text-sm font-medium text-text-secondary transition-colors duration-150 hover:bg-danger/10 hover:text-danger"
                >
                    <LogOut size={16} strokeWidth={1.75} />
                    Log out
                </Link>
            </div>
        </div>
    );

    return (
        <>
            <Head title={title} />
            <FlashToasts />

            <div className="min-h-screen bg-background text-text-primary">
                <aside className="fixed inset-y-0 left-0 z-30 hidden w-60 border-r border-border bg-surface lg:block">
                    {sidebar}
                </aside>

                {mobileOpen ? (
                    <div className="fixed inset-0 z-40 lg:hidden">
                        <button
                            type="button"
                            aria-label="Close menu"
                            className="absolute inset-0 bg-primary/30"
                            onClick={() => setMobileOpen(false)}
                        />
                        <aside className="relative z-10 h-full w-64 border-r border-border bg-surface shadow-lg">
                            <button
                                type="button"
                                aria-label="Close menu"
                                className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-muted hover:text-text-primary"
                                onClick={() => setMobileOpen(false)}
                            >
                                <X size={18} strokeWidth={1.75} />
                            </button>
                            {sidebar}
                        </aside>
                    </div>
                ) : null}

                <div className="lg:pl-60">
                    <header className="sticky top-0 z-20 flex h-14 items-center gap-3 border-b border-border bg-surface/90 px-4 backdrop-blur sm:px-6 lg:px-8">
                        <button
                            type="button"
                            aria-label="Open menu"
                            className="flex h-9 w-9 items-center justify-center rounded-lg text-text-secondary hover:bg-surface-muted hover:text-text-primary lg:hidden"
                            onClick={() => setMobileOpen(true)}
                        >
                            <Menu size={18} strokeWidth={1.75} />
                        </button>
                        <span className="text-sm font-medium text-text-secondary">{title}</span>
                    </header>

                    <main className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">{children}</main>
                </div>
            </div>
        </>
    );
}
