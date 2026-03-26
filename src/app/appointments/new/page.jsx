'use client';
import { Suspense } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { useI18n } from '../../../i18n/I18nProvider';

function NewAppointmentContent() {
    const searchParams = useSearchParams();
    const propertyId = searchParams.get('propertyId');
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const { t } = useI18n();

    const [date, setDate] = useState('');
    const [time, setTime] = useState('10:00');
    const [property, setProperty] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (!user || user.role !== 'tenant') {
            router.push('/login');
        }
        if (propertyId) {
            axios.get(`/api-server/properties/${propertyId}`).then(res => setProperty(res.data));
        }
    }, [user, router, propertyId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (submitting) return;
        setSubmitting(true);
        try {
            const appointmentData = {
                propertyId: Number(propertyId),
                userId: Number(user.id),
                ownerId: property.ownerId ? Number(property.ownerId) : 0,
                status: 'pending',
                scheduledDate: date,
                scheduledTime: time,
                timestamp: new Date().toISOString(),
                propertyTitle: property.title || ''
            };
            console.log('Booking appointment:', appointmentData);
            const response = await axios.post('/api-server/appointments', appointmentData);
            console.log('Appointment created:', response.data);
            alert(t('appointments.success') || 'Appointment booked successfully!');
            router.push('/appointments');
        } catch (err) {
            console.error('Booking error:', err);
            alert(t('appointments.error') || 'Failed to book appointment. Please try again.');
        } finally {
            setSubmitting(false);
        }
    };

    if (!property) return <div className="text-center mt-10">{t('common.loading') || 'Loading...'}</div>;

    return (
        <div className="max-w-md mx-auto auth-card">
            <h2 className="text-xl font-bold mb-6">{t('appointments.bookTitle') || 'Book Appointment'}</h2>
            <div className="mb-4 p-3 bg-gray-50 rounded-lg border border-gray-200">
                <p className="font-semibold text-gray-800">{property.title}</p>
                <p className="text-sm text-gray-500">{property.city} • {property.type}</p>
                <p className="text-sm font-bold text-blue-600">${property.price} / month</p>
            </div>
            <form onSubmit={handleSubmit}>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">{t('appointments.pickDate') || 'Select Date'}</label>
                    <input
                        type="date"
                        value={date}
                        onChange={e => setDate(e.target.value)}
                        required
                        min={new Date().toISOString().split('T')[0]}
                        className="input-field"
                    />
                </div>
                <div className="mb-4">
                    <label className="block text-sm font-medium mb-1">Select Time</label>
                    <input
                        type="time"
                        value={time}
                        onChange={e => setTime(e.target.value)}
                        required
                        className="input-field"
                    />
                </div>
                <button type="submit" disabled={submitting} className="btn-primary">
                    {submitting ? 'Booking...' : (t('appointments.submit') || 'Confirm Booking')}
                </button>
            </form>
        </div>
    );
}

export default function NewAppointment() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <NewAppointmentContent />
        </Suspense>
    );
}
