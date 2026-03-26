'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../redux/authSlice';
import { useRouter } from 'next/navigation';
import { useI18n } from '../i18n/I18nProvider';

export default function Header() {
    const { user } = useSelector(state => state.auth);
    const dispatch = useDispatch();
    const router = useRouter();
    const { t, locale, setLocale } = useI18n();
    const [searchTerm, setSearchTerm] = useState('');
    const [mounted, setMounted] = useState(false);

    useEffect(()=>{
        setMounted(true);
    },[]);

    const handleLogout = () => {
        dispatch(logout());
        router.push('/');
    };

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchTerm.trim()) {
            router.push(`/properties?city=${encodeURIComponent(searchTerm.trim())}`);
        } else {
            router.push('/properties');
        }
    };

    return (
        <header className="bg-white shadow-sm border-b border-black sticky top-0 z-50">
            <div className="container mx-auto px-4 flex items-center justify-between h-14">
                <div className="flex items-center gap-6">
                    <Link href="/" className="text-2xl font-bold text-gray-800">Rentify</Link>
                    <nav className="hidden md:flex gap-4 text-gray-600 font-medium text-sm">
                        <Link href="/properties?sort=recent" className="hover:text-blue-600">{t('nav.recent')}</Link>
                        <Link href="/properties?sort=top" className="hover:text-blue-600">{t('nav.top')}</Link>
                        {mounted && user?.role === 'tenant' && (
                            <Link href="/appointments" className="hover:text-blue-600">{t('nav.myAppointments')}</Link>
                        )}
                        {mounted && user?.role === 'owner' && (
                            <Link href="/owners" className="hover:text-blue-600">{t('nav.myProperties')}</Link>
                        )}
                        {mounted && user?.role === 'admin' && (
                            <Link href="/admin" className="hover:text-blue-600">{t('nav.dashboard')}</Link>
                        )}
                    </nav>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={locale}
                        onChange={(e) => setLocale(e.target.value)}
                        className="border border-gray-300 text-xs px-1 py-1 rounded"
                        id="language-selector"
                    >
                        <option value="en">EN</option>
                        <option value="es">ES</option>
                        <option value="fr">FR</option>
                    </select>
                    <form onSubmit={handleSearch} className="hidden md:flex items-center border border-black p-1">
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            placeholder={t('nav.search')}
                            className="w-40 px-2 py-0.5 text-sm focus:outline-none"
                            id="search-input"
                        />
                        <button type="submit" className="px-2 py-0.5 text-sm font-bold hover:bg-gray-100" id="search-button">
                            🔍
                        </button>
                    </form>
                    {user ? (
                        <div className="flex items-center gap-3">
                            <span className="text-sm font-medium text-gray-700">{user.name}</span>
                            <button onClick={handleLogout} className="border border-black px-3 py-1 text-sm font-bold hover:bg-gray-100">{t('nav.logout')}</button>
                        </div>
                    ) : (
                        <Link href="/login" className="border border-black px-3 py-1 text-sm font-bold hover:bg-gray-100">{t('nav.login')}</Link>
                    )}
                </div>
            </div>
        </header>
    );
}
