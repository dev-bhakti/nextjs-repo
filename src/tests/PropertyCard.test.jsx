import React from 'react';
import { render, screen } from '@testing-library/react';
import PropertyCard from '../../components/PropertyCard';

// Mock next/link
jest.mock('next/link', () => {
    return function MockLink({ children, href }) {
        return <a href={href}>{children}</a>;
    };
});

describe('PropertyCard', () => {
    const mockProperty = {
        id: 1,
        title: 'Luxury Apartment in Los Angeles',
        city: 'Los Angeles',
        type: 'Apartment',
        price: 1292,
        images: ['https://picsum.photos/id/1015/800/600'],
        availability: 'Available',
        verified: true
    };

    it('renders property title', () => {
        render(<PropertyCard property={mockProperty} />);
        expect(screen.getByText('Luxury Apartment in Los Angeles')).toBeInTheDocument();
    });

    it('renders property price', () => {
        render(<PropertyCard property={mockProperty} />);
        expect(screen.getByText('$1292 / month')).toBeInTheDocument();
    });

    it('renders city and type', () => {
        render(<PropertyCard property={mockProperty} />);
        expect(screen.getByText(/Los Angeles/)).toBeInTheDocument();
        expect(screen.getByText(/Apartment/)).toBeInTheDocument();
    });

    it('renders view link', () => {
        render(<PropertyCard property={mockProperty} />);
        const viewLink = screen.getByText('View');
        expect(viewLink).toBeInTheDocument();
        expect(viewLink.closest('a')).toHaveAttribute('href', '/properties/1');
    });

    it('renders property image', () => {
        render(<PropertyCard property={mockProperty} />);
        const img = screen.getByAltText('Luxury Apartment in Los Angeles');
        expect(img).toHaveAttribute('src', 'https://picsum.photos/id/1015/800/600');
    });
});
