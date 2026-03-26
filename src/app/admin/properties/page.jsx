'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../../i18n/I18nProvider';

export default function AdminProperties() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [properties, setProperties] = useState([]);
    const { t } = useI18n();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            router.push('/login');
            return;
        }
        fetchProperties();
    }, [user]);

    const fetchProperties = async () => {
        const { data } = await axios.get('/api-server/properties');
        setProperties(data);
    };

    const handleVerify = async (id) => {
        await axios.patch(`/api-server/properties/${id}`, { verified: true });
        fetchProperties();
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this property?')) {
            await axios.delete(`/api-server/properties/${id}`);
            fetchProperties();
        }
    };

    if (!user) return null;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">{t('admin.manageProperty')}</h2>
            <div className="bg-white border rounded overflow-x-auto">
                <table>
                    <thead>
                        <tr>
                            <th>{t('admin.propertyDetails')}</th>
                            <th>{t('appointments.action')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {properties.map(p => (
                            <tr key={p.id}>
                                <td>
                                    <div className="font-medium">{p.title}</div>
                                    <div className="text-xs text-gray-500">{p.city} · {p.type} · ${p.price}/mo</div>
                                    <div className="text-xs mt-1">
                                        <span className={`badge ${p.verified ? 'badge-success' : 'badge-warning'}`}>
                                            {p.verified ? 'Verified' : 'Unverified'}
                                        </span>
                                    </div>
                                </td>
                                <td className="flex gap-2 flex-wrap">
                                    {!p.verified && (
                                        <button onClick={() => handleVerify(p.id)} className="border border-black px-2 py-1 text-xs hover:bg-green-100 text-green-600">
                                            {t('admin.verify')}
                                        </button>
                                    )}
                                    <button onClick={() => handleDelete(p.id)} className="border border-black px-2 py-1 text-xs hover:bg-red-100 text-red-600">
                                        {t('admin.deleteUser')}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
