'use client';
import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useI18n } from '../../../i18n/I18nProvider';

export default function PropertyDetails() {
    const { id } = useParams();
    const [property, setProperty] = useState(null);
    const router = useRouter();
    const { user } = useSelector(state => state.auth);
    const { t } = useI18n();

    useEffect(() => {
        if (id) {
            axios.get(`/api-server/properties/${id}`).then(res => setProperty(res.data)).catch(console.error);
        }
    }, [id]);

    const handleBook = () => {
        if (!user) {
            alert(t('property.loginRequired'));
            router.push('/login');
            return;
        }
        if (user.role !== 'tenant') {
            alert(t('property.onlyTenants'));
            return;
        }
        router.push(`/appointments/new?propertyId=${id}`);
    };

    if (!property) return <div className="text-center mt-10">{t('common.loading')}</div>;

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-xl font-bold mb-4">{t('property.details')}</h2>
            <div className="flex gap-4 overflow-x-auto mb-6">
                {property.images && property.images.map((img, i) => (
                    <img key={i} src={img} alt="Property" className="w-full max-w-lg h-64 object-cover border border-gray-300 rounded" />
                ))}
            </div>
            <h1 className="text-3xl font-bold border-b pb-2 mb-4">{property.title}</h1>
            <p className="text-xl font-semibold mb-4 text-blue-600">${property.price} {t('home.perMonth')}</p>
            <div className="flex gap-4 text-sm text-gray-600 mb-6">
                <span><strong>{t('property.city')}:</strong> {property.city}</span>
                <span><strong>{t('property.type')}:</strong> {property.type}</span>
                <span><strong>{t('property.status')}:</strong> {property.availability}</span>
                <span><strong>{t('property.verified')}:</strong> {property.verified ? t('property.yes') : t('property.no')}</span>
            </div>
            <p className="text-gray-700 leading-relaxed mb-8">{property.description}</p>

            {user?.role !== 'owner' && user?.role !== 'admin' && (
                <button onClick={handleBook} className="bg-yellow-400 hover:bg-yellow-500 font-bold py-3 px-6 border border-black shadow">
                    {t('property.bookAppointment')}
                </button>
            )}
        </div>
    );
}
