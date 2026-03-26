'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../i18n/I18nProvider';

export default function AdminDashboard() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [properties, setProperties] = useState([]);
    const { t } = useI18n();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            router.push('/login');
            return;
        }
        fetchData();
    }, [user]);

    const fetchData = async () => {
        try {
            const [usersRes, propsRes] = await Promise.all([
                axios.get('/api-server/users'),
                axios.get('/api-server/properties')
            ]);
            setUsers(usersRes.data);
            setProperties(propsRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const pendingVerification = properties.filter(p => !p.verified).length;
    const recentUsers = users.slice(-5).reverse();
    const recentProps = [...properties].sort((a, b) => new Date(b.datePosted) - new Date(a.datePosted)).slice(0, 5);

    if (!user) return null;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">{t('admin.dashboard')}</h2>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="border border-gray-300 rounded p-6 text-center bg-white">
                    <div className="text-3xl font-bold text-blue-600">{users.length}</div>
                    <div className="text-sm text-gray-600 mt-1">{t('admin.totalUsers')}</div>
                </div>
                <div className="border border-gray-300 rounded p-6 text-center bg-white">
                    <div className="text-3xl font-bold text-green-600">{properties.length}</div>
                    <div className="text-sm text-gray-600 mt-1">{t('admin.totalProperties')}</div>
                </div>
                <div className="border border-gray-300 rounded p-6 text-center bg-white">
                    <div className="text-3xl font-bold text-yellow-600">{pendingVerification}</div>
                    <div className="text-sm text-gray-600 mt-1">{t('admin.totalVerificationPending')}</div>
                </div>
            </div>

            {/* Recent Data */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-gray-300 rounded p-4 bg-white">
                    <h3 className="font-bold mb-3">{t('admin.recentUsers')}</h3>
                    <ul className="space-y-2">
                        {recentUsers.map(u => (
                            <li key={u.id} className="text-sm flex justify-between border-b pb-2">
                                <span>{u.name}</span>
                                <span className="text-gray-500">{u.role}</span>
                            </li>
                        ))}
                    </ul>
                </div>
                <div className="border border-gray-300 rounded p-4 bg-white">
                    <h3 className="font-bold mb-3">{t('admin.recentProperties')}</h3>
                    <ul className="space-y-2">
                        {recentProps.map(p => (
                            <li key={p.id} className="text-sm flex justify-between border-b pb-2">
                                <span>{p.title}</span>
                                <span className={`badge ${p.verified ? 'badge-success' : 'badge-warning'}`}>
                                    {p.verified ? 'Verified' : 'Pending'}
                                </span>
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>
    );
}
