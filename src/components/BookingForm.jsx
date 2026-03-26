'use client';
import { useState } from 'react';

export default function BookingForm({ onSubmit, propertyTitle }) {
    const [date, setDate] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (date) {
            onSubmit(date);
        }
    };

    return (
        <form onSubmit={handleSubmit} className="bg-white border rounded p-6 max-w-md" id="booking-form">
            <h3 className="text-lg font-bold mb-4">Book Appointment{propertyTitle ? ` - ${propertyTitle}` : ''}</h3>
            <div className="mb-4">
                <label className="block text-sm font-medium mb-1" htmlFor="booking-date">Pick a Date</label>
                <input
                    type="date"
                    id="booking-date"
                    value={date}
                    onChange={e => setDate(e.target.value)}
                    required
                    className="input-field"
                />
            </div>
            <button type="submit" className="btn-primary" id="booking-submit">Submit Request</button>
        </form>
    );
}
