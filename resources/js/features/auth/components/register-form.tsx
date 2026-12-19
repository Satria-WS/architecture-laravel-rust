import { Link, useForm } from '@inertiajs/react';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import { Input } from '../../../components/ui/input';
import { Label } from '../../../components/ui/label';
import type { RegisterFormData } from '../types/auth.types';

export function RegisterForm() {
    const form = useForm<RegisterFormData>({
        name: '',
        email: '',
        password: '',
        password_confirmation: '',
    });

    function submit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        form.post('/register', {
            onFinish: () => form.reset('password', 'password_confirmation'),
        });
    }

    return (
        <form onSubmit={submit} className="flex flex-col gap-4" noValidate>
            <div className="flex flex-col gap-1.5">
                <Label htmlFor="name">Name</Label>
                <Input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    placeholder="Your name"
                    value={form.data.name}
                    onChange={(event) => form.setData('name', event.target.value)}
                    error={form.errors.name}
                    autoFocus
                />
                {form.errors.name ? (
                    <p role="alert" className="text-xs text-danger">
                        {form.errors.name}
                    </p>
                ) : null}
            </div>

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
                    autoComplete="new-password"
                    placeholder="At least 8 characters"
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

            <div className="flex flex-col gap-1.5">
                <Label htmlFor="password_confirmation">Confirm password</Label>
                <Input
                    id="password_confirmation"
                    name="password_confirmation"
                    type="password"
                    autoComplete="new-password"
                    placeholder="Repeat your password"
                    value={form.data.password_confirmation}
                    onChange={(event) => form.setData('password_confirmation', event.target.value)}
                    error={form.errors.password_confirmation}
                />
                {form.errors.password_confirmation ? (
                    <p role="alert" className="text-xs text-danger">
                        {form.errors.password_confirmation}
                    </p>
                ) : null}
            </div>

            <Button type="submit" className="w-full" loading={form.processing}>
                {form.processing ? 'Creating account...' : 'Create account'}
            </Button>

            <p className="text-center text-sm text-text-secondary">
                Already have an account?{' '}
                <Link href="/login" className="font-medium text-text-primary underline underline-offset-4">
                    Sign in
                </Link>
            </p>
        </form>
    );
}
