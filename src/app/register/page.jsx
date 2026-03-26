'use client';
import { useState } from 'react';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '../../i18n/I18nProvider';

export default function Register() {
    const [form, setForm] = useState({ name: '', email: '', password: '', phone: '', role: 'tenant' });
    const router = useRouter();
    const { t } = useI18n();

    const handleRegister = async (e) => {
        e.preventDefault();
        const newUser = { ...form, verified: form.role !== 'owner' };
        try {
            await axios.post('/api-server/users', newUser);
            alert(t('register.success'));
            router.push('/login');
        } catch (err) {
            alert(t('register.error'));
        }
    };

    return (
        <div className="auth-card">
            <h2 className="text-2xl font-bold mb-6 text-center text-gray-800">{t('register.title')}</h2>
            <form onSubmit={handleRegister}>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('register.name')}</label>
                    <input type="text" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="input-field" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('register.email')}</label>
                    <input type="email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="input-field" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('register.password')}</label>
                    <input type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} className="input-field" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('register.phone')}</label>
                    <input type="text" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="input-field" required />
                </div>
                <div>
                    <label className="block text-sm font-medium text-gray-700">{t('register.role')}</label>
                    <select value={form.role} onChange={e => setForm({ ...form, role: e.target.value })} className="input-field">
                        <option value="tenant">{t('register.tenant')}</option>
                        <option value="owner">{t('register.owner')}</option>
                    </select>
                </div>
                <button type="submit" className="btn-primary mt-2">{t('register.signUp')}</button>
            </form>
            <p className="mt-4 text-center text-sm text-gray-600">
                {t('register.hasAccount')} <Link href="/login" className="text-blue-600 hover:underline">{t('register.loginHere')}</Link>
            </p>
        </div>
    );
}
