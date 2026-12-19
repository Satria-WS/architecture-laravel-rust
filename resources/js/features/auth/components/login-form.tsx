import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import type { LoginFormData } from '../types/auth.types';

export function LoginForm() {
    const form = useForm<LoginFormData>({
        email: '',
        password: '',
        remember: false,
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/login', {
            onFinish: () => form.reset('password'),
        });
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="email">Email</Label>
                <Input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="you@example.com"
                    value={form.data.email}
                    onChange={(event) => form.setData('email', event.target.value)}
                    error={form.errors.email}
                    autoFocus
                />
                {form.errors.email ? (
                    <p role="alert" className="text-xs text-danger">
                        {form.errors.email}
                    </p>
                ) : null}
            </div>

            <div className="flex flex-col gap-1.5">
                <Label htmlFor="password">Password</Label>
                <Input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="current-password"
                    placeholder="Enter your password"
                    value={form.data.password}
                    onChange={(event) => form.setData('password', event.target.value)}
                    error={form.errors.password}
                />
                {form.errors.password ? (
                    <p role="alert" className="text-xs text-danger">
                        {form.errors.password}
                    </p>
                ) : null}
            </div>

            <label className="flex items-center gap-2 text-sm text-text-secondary">
                <input
                    type="checkbox"
                    name="remember"
                    checked={form.data.remember}
                    onChange={(event) => form.setData('remember', event.target.checked)}
                    className="h-4 w-4 rounded border-border accent-primary"
                />
                Remember me
            </label>

            <Button type="submit" className="w-full" loading={form.processing}>
                {form.processing ? 'Signing in...' : 'Sign in'}
            </Button>

            <p className="text-center text-sm text-text-secondary">
                Don&apos;t have an account?{' '}
                <Link href="/register" className="font-medium text-text-primary underline underline-offset-4">
                    Create one
                </Link>
            </p>
        </form>
    );
}
