import { AuthLayout } from '../../components/layouts/auth-layout';
import { RegisterForm } from '../../features/auth/components/register-form';

export default function Register() {
    return (
        <AuthLayout title="Create your account" description="Start organizing your items in seconds.">
            <RegisterForm />
        </AuthLayout>
    );
}
