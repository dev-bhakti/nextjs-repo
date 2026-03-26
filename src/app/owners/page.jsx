'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '../../i18n/I18nProvider';

export default function OwnerDashboard() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [properties, setProperties] = useState([]);
    const [appointments, setAppointments] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editProp, setEditProp] = useState(null);
    const { t } = useI18n();

    const [form, setForm] = useState({
        title: '', type: 'Apartment', bedrooms: '', bathrooms: '', area: '',
        images: '', location: '', city: '', description: '', price: ''
    });

    useEffect(() => {
        if (!user || user.role !== 'owner') {
            router.push('/login');
            return;
        }
        fetchData();
    }, [user]);

    const fetchData = async () => {
        try {
            const [propRes, appRes] = await Promise.all([
                axios.get(`/api-server/properties?ownerId=${user.id}`),
                axios.get(`/api-server/appointments?ownerId=${user.id}`)
            ]);
            setProperties(propRes.data);
            setAppointments(appRes.data);
        } catch (error) {
            console.error(error);
        }
    };

    const handleAddProperty = async (e) => {
        e.preventDefault();
        const newProp = {
            title: form.title,
            type: form.type,
            description: form.description || 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
            city: form.city,
            price: Number(form.price),
            images: form.images ? form.images.split(',').map(s => s.trim()) : ['https://picsum.photos/800/600'],
            ownerId: Number(user.id),
            highlight: false,
            datePosted: new Date().toISOString().split('T')[0],
            verified: false,
            availability: 'Available'
        };
        try {
            if (editProp) {
                await axios.patch(`/api-server/properties/${editProp.id}`, newProp);
            } else {
                await axios.post('/api-server/properties', newProp);
            }
            setShowForm(false);
            setEditProp(null);
            setForm({ title: '', type: 'Apartment', bedrooms: '', bathrooms: '', area: '', images: '', location: '', city: '', description: '', price: '' });
            fetchData();
        } catch (error) {
            alert('Error saving property');
        }
    };

    const handleEdit = (prop) => {
        setEditProp(prop);
        setForm({
            title: prop.title, type: prop.type, bedrooms: '', bathrooms: '', area: '',
            images: prop.images?.join(', ') || '', location: '', city: prop.city,
            description: prop.description, price: String(prop.price)
        });
        setShowForm(true);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this property?')) {
            await axios.delete(`/api-server/properties/${id}`);
            fetchData();
        }
    };

    const toggleAvailability = async (prop) => {
        const newAvailability = prop.availability === 'Available' ? 'Not Available' : 'Available';
        await axios.patch(`/api-server/properties/${prop.id}`, { availability: newAvailability });
        fetchData();
    };

    const handleAppointmentAction = async (id, status) => {
        await axios.patch(`/api-server/appointments/${id}`, { status });
        fetchData();
    };

    if (!user) return null;

    // If showForm, show form page
    if (showForm) {
        return (
            <div className="max-w-2xl mx-auto">
                <h2 className="text-2xl font-bold mb-6">{editProp ? 'Edit Property' : t('owner.addPropertyForm')}</h2>
                <form onSubmit={handleAddProperty} className="bg-white border rounded p-6">
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.propertyTitle')}</label>
                        <input type="text" value={form.title} onChange={e => setForm({ ...form, title: e.target.value })} className="input-field" required />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.propertyType')}</label>
                        <select value={form.type} onChange={e => setForm({ ...form, type: e.target.value })} className="input-field">
                            <option>Apartment</option><option>House</option><option>Condo</option><option>Studio</option><option>Villa</option>
                        </select>
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.bedrooms')}</label>
                        <input type="number" value={form.bedrooms} onChange={e => setForm({ ...form, bedrooms: e.target.value })} className="input-field" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.bathrooms')}</label>
                        <input type="number" value={form.bathrooms} onChange={e => setForm({ ...form, bathrooms: e.target.value })} className="input-field" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.area')}</label>
                        <input type="text" value={form.area} onChange={e => setForm({ ...form, area: e.target.value })} className="input-field" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.propertyImageUrl')}</label>
                        <input type="text" value={form.images} onChange={e => setForm({ ...form, images: e.target.value })} className="input-field" placeholder="URL1, URL2" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.location')}</label>
                        <input type="text" value={form.location} onChange={e => setForm({ ...form, location: e.target.value })} className="input-field" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.city')}</label>
                        <input type="text" value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} className="input-field" required />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.description')}</label>
                        <textarea value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} className="input-field" rows="3" />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('owner.price')}</label>
                        <input type="number" value={form.price} onChange={e => setForm({ ...form, price: e.target.value })} className="input-field" required />
                    </div>
                    <div className="flex gap-3">
                        <button type="submit" className="btn-primary">{editProp ? t('owner.update') : t('owner.addProperty')}</button>
                        <button type="button" onClick={() => { setShowForm(false); setEditProp(null); }} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div>
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold">{t('owner.myPropertyListing')}</h2>
                <button onClick={() => setShowForm(true)} className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 font-bold text-sm">
                    {t('owner.addNewProperty')}
                </button>
            </div>

            {/* Property Listings Table */}
            <div className="bg-white border rounded overflow-x-auto mb-8">
                <table>
                    <thead>
                        <tr>
                            <th>{t('owner.propertyTitle')}</th>
                            <th>{t('owner.propertyType')}</th>
                            <th>{t('owner.location')}</th>
                            <th>{t('owner.verificationStatus')}</th>
                            <th>{t('appointments.action')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {properties.map(prop => (
                            <tr key={prop.id}>
                                <td className="font-medium">{prop.title}</td>
                                <td>{prop.type}</td>
                                <td>{prop.city}</td>
                                <td>
                                    <span className={`badge ${prop.verified ? 'badge-success' : 'badge-warning'}`}>
                                        {prop.verified ? 'Verified' : 'Pending'}
                                    </span>
                                </td>
                                <td className="flex gap-2 flex-wrap">
                                    <button onClick={() => handleEdit(prop)} className="border border-black px-2 py-1 text-xs hover:bg-gray-100">{t('owner.update')}</button>
                                    <button onClick={() => handleDelete(prop.id)} className="border border-black px-2 py-1 text-xs hover:bg-red-100 text-red-600">{t('owner.delete')}</button>
                                    <button onClick={() => toggleAvailability(prop)} className="border border-black px-2 py-1 text-xs hover:bg-blue-100">
                                        {t('owner.availability')}: {prop.availability}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
                {properties.length === 0 && <p className="p-4 text-center text-gray-500">No properties listed yet.</p>}
            </div>

            {/* Appointments on owner's properties */}
            <h3 className="text-xl font-bold mb-4">Appointments on My Properties</h3>
            <div className="bg-white border rounded overflow-x-auto">
                <table>
                    <thead>
                        <tr>
                            <th>Property</th>
                            <th>Tenant ID</th>
                            <th>{t('appointments.status')}</th>
                            <th>{t('appointments.date')}</th>
                            <th>{t('appointments.action')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {appointments.map(app => {
                            const prop = properties.find(p => p.id === app.propertyId || String(p.id) === String(app.propertyId));
                            return (
                                <tr key={app.id}>
                                    <td>{prop?.title || `Property #${app.propertyId}`}</td>
                                    <td>User #{app.userId}</td>
                                    <td>
                                        <span className={`badge ${app.status === 'confirmed' ? 'badge-success' : app.status === 'cancelled' ? 'badge-danger' : 'badge-warning'}`}>
                                            {app.status}
                                        </span>
                                    </td>
                                    <td>{app.scheduledDate}</td>
                                    <td className="flex gap-2">
                                        {app.status === 'pending' && (
                                            <>
                                                <button onClick={() => handleAppointmentAction(app.id, 'confirmed')} className="border border-black px-2 py-1 text-xs hover:bg-green-100 text-green-600">Confirm</button>
                                                <button onClick={() => handleAppointmentAction(app.id, 'cancelled')} className="border border-black px-2 py-1 text-xs hover:bg-red-100 text-red-600">Reject</button>
                                            </>
                                        )}
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
                {appointments.length === 0 && <p className="p-4 text-center text-gray-500">No appointments yet.</p>}
            </div>
        </div>
    );
}
