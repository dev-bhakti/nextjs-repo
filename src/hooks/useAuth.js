import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

export function useAuth(requiredRole) {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();

    useEffect(() => {
        if (!user) {
            router.push('/login');
        } else if (requiredRole && user.role !== requiredRole) {
            router.push('/');
        }
    }, [user, requiredRole, router]);

    return { user, isAuthenticated: !!user, isAuthorized: user?.role === requiredRole };
}
