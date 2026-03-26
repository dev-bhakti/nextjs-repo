'use client';
import { useState } from 'react';
import axios from 'axios';
import { useDispatch } from 'react-redux';
import { loginSuccess } from '../../redux/authSlice';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '../../i18n/I18nProvider';

export default function Login() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const dispatch = useDispatch();
    const router = useRouter();
    const { t } = useI18n();

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const { data } = await axios.get(`/api-server/users?email=${email}`);
            const user = data[0];
            if (user && user.password === password) {
                dispatch(loginSuccess(user));
                if (user.role === 'admin') router.push('/admin');
                else if (user.role === 'owner') router.push('/owners');
                else router.push('/properties');
            } else {
                alert(t('login.invalidCredentials'));
            }
        } catch (err) {
            alert(t('login.loginError'));
        }
    };

    return (
        <div className="auth-card">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">{t('login.title')}</h2>
            <form onSubmit={handleLogin}>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('login.email')}</label>
                    <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('login.password')}</label>
                    <input type="password" value={password} onChange={e => setPassword(e.target.value)} className="input-field" required />
                </div>
                <button type="submit" className="btn-primary mt-2">{t('login.signIn')}</button>
            </form>
            <p className="mt-4 text-center text-sm text-gray-600">
                {t('login.noAccount')} <Link href="/register" className="text-blue-600 hover:underline">{t('login.registerHere')}</Link>
            </p>
        </div>
    );
}
