'use client';
import { Suspense } from 'react';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { useI18n } from '../../i18n/I18nProvider';

function PropertiesContent() {
    const [properties, setProperties] = useState([]);
    const [allProperties, setAllProperties] = useState([]);
    const [cityFilter, setCityFilter] = useState('');
    const [typeFilter, setTypeFilter] = useState('');
    const searchParams = useSearchParams();
    const sort = searchParams.get('sort');
    const searchQuery = searchParams.get('city');
    const { t } = useI18n();

    useEffect(() => {
        const fetchData = async () => {
            if (sort === 'top') {
                // Fetch from top-properties endpoint, then resolve each propertyId
                const [topRes, allRes] = await Promise.all([
                    axios.get('/api-server/top-properties'),
                    axios.get('/api-server/properties')
                ]);
                const allProps = allRes.data;
                const topIds = topRes.data.map(t => t.propertyId);
                const resolved = topIds
                    .map(id => allProps.find(p => p.id === id || String(p.id) === String(id)))
                    .filter(Boolean);
                setAllProperties(resolved);
            } else if (sort === 'recent') {
                // Fetch from recent-properties endpoint, then resolve each propertyId
                const [recentRes, allRes] = await Promise.all([
                    axios.get('/api-server/recent-properties'),
                    axios.get('/api-server/properties')
                ]);
                const allProps = allRes.data;
                const recentIds = recentRes.data.map(r => r.propertyId);
                const resolved = recentIds
                    .map(id => allProps.find(p => p.id === id || String(p.id) === String(id)))
                    .filter(Boolean);
                setAllProperties(resolved);
            } else {
                const res = await axios.get('/api-server/properties');
                setAllProperties(res.data);
            }
        };
        fetchData();
    }, [sort]);

    // Client-side filtering for search, city, and type
    useEffect(() => {
        let filtered = [...allProperties];

        // Search query from header search box (searches across city, title, type)
        if (searchQuery) {
            const q = searchQuery.toLowerCase();
            filtered = filtered.filter(p =>
                p.city?.toLowerCase().includes(q) ||
                p.title?.toLowerCase().includes(q) ||
                p.type?.toLowerCase().includes(q)
            );
        }

        // City dropdown filter
        if (cityFilter) {
            filtered = filtered.filter(p => p.city === cityFilter);
        }

        // Type dropdown filter
        if (typeFilter) {
            filtered = filtered.filter(p => p.type === typeFilter);
        }

        setProperties(filtered);
    }, [allProperties, searchQuery, cityFilter, typeFilter]);

    return (
        <div>
            <h2 className="text-2xl font-bold mb-4">{t('home.title')}</h2>

            {searchQuery && (
                <div className="mb-4 flex items-center gap-2">
                    <span className="text-sm text-gray-600">
                        Search results for: <strong>&quot;{searchQuery}&quot;</strong>
                    </span>
                    <Link href="/properties" className="text-xs text-blue-600 hover:underline">Clear search</Link>
                </div>
            )}

            <div className="flex gap-4 mb-6">
                <select value={cityFilter} onChange={e => setCityFilter(e.target.value)} className="border border-gray-300 px-3 py-2 rounded text-sm">
                    <option value="">All Cities</option>
                    <option value="New York">New York</option>
                    <option value="Los Angeles">Los Angeles</option>
                    <option value="Chicago">Chicago</option>
                    <option value="Houston">Houston</option>
                    <option value="Phoenix">Phoenix</option>
                </select>
                <select value={typeFilter} onChange={e => setTypeFilter(e.target.value)} className="border border-gray-300 px-3 py-2 rounded text-sm">
                    <option value="">All Types</option>
                    <option value="Apartment">Apartment</option>
                    <option value="House">House</option>
                    <option value="Condo">Condo</option>
                    <option value="Studio">Studio</option>
                    <option value="Villa">Villa</option>
                </select>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {properties.map(p => (
                    <div key={p.id} className="card flex flex-col">
                        <img src={p.images && p.images[0] ? p.images[0] : 'https://picsum.photos/400/300'} alt={p.title} className="w-full h-48 object-cover" />
                        <div className="p-4 flex-grow flex flex-col">
                            <h3 className="text-lg font-bold text-gray-800">{p.title}</h3>
                            <p className="text-sm text-gray-500 mb-2">{p.city} &bull; {p.type}</p>
                            <div className="text-blue-600 font-bold mb-4">${p.price} {t('home.perMonth')}</div>
                            <div className="mt-auto">
                                <Link href={`/properties/${p.id}`} className="block text-center border border-black hover:bg-gray-100 font-medium py-2 px-4">
                                    {t('home.view')}
                                </Link>
                            </div>
                        </div>
                    </div>
                ))}
                {properties.length === 0 && <p>{t('home.noProperties')}</p>}
            </div>
        </div>
    );
}

export default function Properties() {
    return (
        <Suspense fallback={<div>Loading...</div>}>
            <PropertiesContent />
        </Suspense>
    );
}
