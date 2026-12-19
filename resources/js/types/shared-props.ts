export interface AuthUser {
    id: number | string;
    name: string;
    email: string;
    role?: 'user' | 'admin';
}

export interface FlashProps {
    success?: string;
    error?: string;
}

export interface SharedProps {
    auth: {
        user: AuthUser | null;
    };
    flash: FlashProps;
}
