import { Link, useForm } from '@inertiajs/react';
import Checkbox from '@mui/material/Checkbox';
import FormControlLabel from '@mui/material/FormControlLabel';
import Stack from '@mui/material/Stack';
import { styled } from '@mui/material/styles';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import type { FormEvent } from 'react';

import { Button } from '../../../components/ui/button';
import type { LoginFormData } from '../types/auth.types';

const AuthLink = styled(Link)(({ theme }) => ({
    fontWeight: 500,
    color: theme.palette.text.primary,
    textDecoration: 'underline',
    textUnderlineOffset: 4,
    cursor: 'pointer',
}));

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
        <Stack component="form" onSubmit={submit} noValidate spacing={2}>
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
                autoFocus
            />

            <TextField
                id="password"
                name="password"
                label="Password"
                type="password"
                autoComplete="current-password"
                placeholder="Enter your password"
                value={form.data.password}
                onChange={(event) => form.setData('password', event.target.value)}
                error={Boolean(form.errors.password)}
                helperText={form.errors.password}
            />

            <FormControlLabel
                control={
                    <Checkbox
                        name="remember"
                        checked={form.data.remember}
                        onChange={(event) => form.setData('remember', event.target.checked)}
                    />
                }
                label="Remember me"
                sx={{ width: 'fit-content', cursor: 'pointer' }}
            />

            <Button type="submit" loading={form.processing} fullWidth>
                {form.processing ? 'Signing in...' : 'Sign in'}
            </Button>

            <Typography variant="body2" color="text.secondary" align="center">
                Don&apos;t have an account? <AuthLink href="/register">Create one</AuthLink>
            </Typography>
        </Stack>
    );
}
