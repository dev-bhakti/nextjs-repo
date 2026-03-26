'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../i18n/I18nProvider';

export default function Appointments() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [appointments, setAppointments] = useState([]);
    const [properties, setProperties] = useState({});
    const [loading, setLoading] = useState(true);
    const { t } = useI18n();

    useEffect(() => {
        if (!user) {
            router.push('/login');
            return;
        }
        fetchAppointments();
    }, [user]);

    const fetchAppointments = async () => {
        try {
            setLoading(true);
            const uid = Number(user.id);
            // Fetch ALL appointments and filter client-side to avoid type mismatch
            const { data: allAppointments } = await axios.get('/api-server/appointments');
            const myAppointments = allAppointments.filter(
                a => Number(a.userId) === uid
            );
            console.log('User ID:', uid, 'Found appointments:', myAppointments.length);
            setAppointments(myAppointments);

            // Fetch property details for each appointment
            const propData = {};
            for (const app of myAppointments) {
                const pid = Number(app.propertyId);
                if (!propData[pid]) {
                    try {
                        const res = await axios.get(`/api-server/properties/${pid}`);
                        propData[pid] = res.data;
                    } catch {
                        propData[pid] = null;
                    }
                }
            }
            setProperties(propData);
        } catch (error) {
            console.error('Error fetching appointments:', error);
        } finally {
            setLoading(false);
        }
    };

    const cancelAppointment = async (id) => {
        if (confirm(t('appointments.cancelConfirm') || 'Cancel this appointment?')) {
            await axios.patch(`/api-server/appointments/${id}`, { status: 'cancelled' });
            fetchAppointments();
        }
    };

    const updateDate = async (id, newDate) => {
        await axios.patch(`/api-server/appointments/${id}`, { scheduledDate: newDate });
        fetchAppointments();
    };

    if (!user) return null;

    return (
        <div className="max-w-5xl mx-auto">
            <h2 className="text-2xl font-bold mb-6">{t('appointments.title') || 'Appointment details'}</h2>

            {loading ? (
                <div className="text-center py-8 text-gray-500">Loading appointments...</div>
            ) : (
                <div className="bg-white border rounded overflow-x-auto">
                    <table>
                        <thead>
                            <tr>
                                <th>#</th>
                                <th>{t('appointments.property') || 'Property'}</th>
                                <th>{t('appointments.status') || 'Status'}</th>
                                <th>{t('appointments.date') || 'Date'}</th>
                                <th>{t('appointments.time') || 'Time'}</th>
                                <th>{t('appointments.action') || 'Action'}</th>
                            </tr>
                        </thead>
                        <tbody>
                            {appointments.map((app, idx) => (
                                <tr key={app.id}>
                                    <td>{idx + 1}</td>
                                    <td className="font-medium">
                                        {app.propertyTitle || properties[Number(app.propertyId)]?.title || `Property #${app.propertyId}`}
                                    </td>
                                    <td>
                                        <span className={`badge ${app.status === 'confirmed' ? 'badge-success' : app.status === 'cancelled' ? 'badge-danger' : 'badge-warning'}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td>{app.scheduledDate}</td>
                                    <td>{app.scheduledTime || (app.timestamp ? new Date(app.timestamp).toLocaleTimeString() : '-')}</td>
                                    <td className="flex gap-2">
                                        {app.status !== 'cancelled' && (
                                            <>
                                                <button
                                                    onClick={() => {
                                                        const newDate = prompt('Enter new date (YYYY-MM-DD):', app.scheduledDate);
                                                        if (newDate) updateDate(app.id, newDate);
                                                    }}
                                                    className="border border-gray-300 px-3 py-1.5 text-xs hover:bg-gray-50 rounded-lg font-medium"
                                                >
                                                    {t('appointments.update') || 'update'}
                                                </button>
                                                <button
                                                    onClick={() => cancelAppointment(app.id)}
                                                    className="border border-red-200 px-3 py-1.5 text-xs hover:bg-red-50 text-red-600 rounded-lg font-medium"
                                                >
                                                    {t('appointments.cancel') || 'cancel'}
                                                </button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                    {appointments.length === 0 && (
                        <p className="p-8 text-center text-gray-400">No appointments found. Book one from a property listing!</p>
                    )}
                </div>
            )}
        </div>
    );
}
