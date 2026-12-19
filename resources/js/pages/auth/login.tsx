import { AuthLayout } from '../../components/layouts/auth-layout';
import { LoginForm } from '../../features/auth/components/login-form';

export default function Login() {
    return (
        <AuthLayout title="Welcome back" description="Sign in to manage your items.">
            <LoginForm />
        </AuthLayout>
    );
}
