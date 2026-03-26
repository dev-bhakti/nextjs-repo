'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../../i18n/I18nProvider';

export default function AdminAppointments() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [appointments, setAppointments] = useState([]);
    const [properties, setProperties] = useState({});
    const [usersMap, setUsersMap] = useState({});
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
            const [appRes, propRes, userRes] = await Promise.all([
                axios.get('/api-server/appointments'),
                axios.get('/api-server/properties'),
                axios.get('/api-server/users')
            ]);
            setAppointments(appRes.data);
            const propMap = {};
            propRes.data.forEach(p => { propMap[p.id] = p; });
            setProperties(propMap);
            const uMap = {};
            userRes.data.forEach(u => { uMap[u.id] = u; });
            setUsersMap(uMap);
        } catch (error) {
            console.error(error);
        }
    };

    const handleStatusChange = async (id, status) => {
        await axios.patch(`/api-server/appointments/${id}`, { status });
        fetchData();
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this appointment?')) {
            await axios.delete(`/api-server/appointments/${id}`);
            fetchData();
        }
    };

    if (!user) return null;

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">{t('admin.manageAppointments')}</h2>
            <div className="bg-white border rounded overflow-x-auto">
                <table>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>{t('appointments.property')}</th>
                            <th>Tenant</th>
                            <th>Owner</th>
                            <th>{t('appointments.status')}</th>
                            <th>{t('appointments.date')}</th>
                            <th>{t('appointments.action')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map(app => (
                            <tr key={app.id}>
                                <td>{app.id}</td>
                                <td>{properties[app.propertyId]?.title || `#${app.propertyId}`}</td>
                                <td>{usersMap[app.userId]?.name || `User #${app.userId}`}</td>
                                <td>{usersMap[app.ownerId]?.name || `Owner #${app.ownerId}`}</td>
                                <td>
                                    <span className={`badge ${app.status === 'confirmed' ? 'badge-success' : app.status === 'cancelled' ? 'badge-danger' : 'badge-warning'}`}>
                                        {app.status}
                                    </span>
                                </td>
                                <td>{app.scheduledDate}</td>
                                <td className="flex gap-1 flex-wrap">
                                    {app.status === 'pending' && (
                                        <button onClick={() => handleStatusChange(app.id, 'confirmed')} className="border border-black px-2 py-1 text-xs hover:bg-green-100 text-green-600">Confirm</button>
                                    )}
                                    {app.status !== 'cancelled' && (
                                        <button onClick={() => handleStatusChange(app.id, 'cancelled')} className="border border-black px-2 py-1 text-xs hover:bg-yellow-100 text-yellow-600">Cancel</button>
                                    )}
                                    <button onClick={() => handleDelete(app.id)} className="border border-black px-2 py-1 text-xs hover:bg-red-100 text-red-600">Delete</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
