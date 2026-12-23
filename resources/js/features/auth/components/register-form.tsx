import { Link, useForm } from '@inertiajs/react';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import type { RegisterFormData } from '../types/auth.types';

const AuthLink = styled(Link)(({ theme }) => ({
    fontWeight: 500,
    color: theme.palette.text.primary,
    textDecoration: 'underline',
    textUnderlineOffset: 4,
    cursor: 'pointer',
}));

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
        <Stack component="form" onSubmit={submit} noValidate spacing={2}>
            <TextField
                id="name"
                name="name"
                label="Name"
                type="text"
                autoComplete="name"
                placeholder="Your name"
                value={form.data.name}
                onChange={(event) => form.setData('name', event.target.value)}
                error={Boolean(form.errors.name)}
                helperText={form.errors.name}
                autoFocus
            />
            <TextField
                id="email"
                name="email"
                label="Email"
                type="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={form.data.email}
                onChange={(event) => form.setData('email', event.target.value)}
                error={Boolean(form.errors.email)}
                helperText={form.errors.email}
            />
            <TextField
                id="password"
                name="password"
                label="Password"
                type="password"
                autoComplete="new-password"
                placeholder="At least 8 characters"
                value={form.data.password}
                onChange={(event) => form.setData('password', event.target.value)}
                error={Boolean(form.errors.password)}
                helperText={form.errors.password}
            />
            <TextField
                id="password_confirmation"
                name="password_confirmation"
                label="Confirm password"
                type="password"
                autoComplete="new-password"
                placeholder="Repeat your password"
                value={form.data.password_confirmation}
                onChange={(event) => form.setData('password_confirmation', event.target.value)}
                error={Boolean(form.errors.password_confirmation)}
                helperText={form.errors.password_confirmation}
            />

            <Button type="submit" loading={form.processing} fullWidth>
                {form.processing ? 'Creating account...' : 'Create account'}
            </Button>

            <Typography variant="body2" color="text.secondary" align="center">
                Already have an account? <AuthLink href="/login">Sign in</AuthLink>
            </Typography>
        </Stack>
    );
}
