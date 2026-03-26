export const API_BASE = '/api-server';

export function formatPrice(price) {
    return `$${Number(price).toLocaleString()}`;
}

export function formatDate(dateString) {
    return new Date(dateString).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

export function getStatusColor(status) {
    switch (status) {
        case 'confirmed': return 'badge-success';
        case 'cancelled': return 'badge-danger';
        case 'pending': return 'badge-warning';
        default: return '';
    }
}
