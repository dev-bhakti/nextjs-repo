'use client';
import Link from 'next/link';

export default function PropertyCard({ property }) {
    return (
        <div className="card flex flex-col" id={`property-card-${property.id}`}>
            <img
                src={property.images && property.images[0] ? property.images[0] : 'https://picsum.photos/400/300'}
                alt={property.title}
                className="w-full h-48 object-cover"
            />
            <div className="p-4 flex-grow flex flex-col">
                <h3 className="text-lg font-bold text-gray-800">{property.title}</h3>
                <p className="text-sm text-gray-500 mb-2">{property.city} &bull; {property.type}</p>
                <div className="text-blue-600 font-bold mb-4">${property.price} / month</div>
                <div className="mt-auto">
                    <Link href={`/properties/${property.id}`} className="block text-center border border-black hover:bg-gray-100 font-medium py-2 px-4">
                        View
                    </Link>
                </div>
            </div>
        </div>
    );
}
