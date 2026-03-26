'use client';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../../i18n/I18nProvider';

export default function AdminUsers() {
    const { user } = useSelector(state => state.auth);
    const router = useRouter();
    const [users, setUsers] = useState([]);
    const [editUser, setEditUser] = useState(null);
    const [editForm, setEditForm] = useState({ name: '', role: '' });
    const { t } = useI18n();

    useEffect(() => {
        if (!user || user.role !== 'admin') {
            router.push('/login');
            return;
        }
        fetchUsers();
    }, [user]);

    const fetchUsers = async () => {
        const { data } = await axios.get('/api-server/users');
        setUsers(data);
    };

    const handleDelete = async (id) => {
        if (confirm('Delete this user?')) {
            await axios.delete(`/api-server/users/${id}`);
            fetchUsers();
        }
    };

    const handleUpdate = async (e) => {
        e.preventDefault();
        await axios.patch(`/api-server/users/${editUser.id}`, editForm);
        setEditUser(null);
        fetchUsers();
    };

    const startEdit = (u) => {
        setEditUser(u);
        setEditForm({ name: u.name, role: u.role });
    };

    if (!user) return null;

    // Show edit form
    if (editUser) {
        return (
            <div>
                <h2 className="text-2xl font-bold mb-6">{t('admin.updateUserForm')}</h2>
                <form onSubmit={handleUpdate} className="bg-white border rounded p-6 max-w-md">
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('admin.name')}</label>
                        <input type="text" value={editForm.name} onChange={e => setEditForm({ ...editForm, name: e.target.value })} className="input-field" required />
                    </div>
                    <div className="mb-3">
                        <label className="block text-sm font-medium mb-1">{t('admin.role')}</label>
                        <select value={editForm.role} onChange={e => setEditForm({ ...editForm, role: e.target.value })} className="input-field">
                            <option value="tenant">Tenant</option>
                            <option value="owner">Owner</option>
                            <option value="admin">Admin</option>
                        </select>
                    </div>
                    <div className="flex gap-3">
                        <button type="submit" className="btn-primary">{t('admin.submit')}</button>
                        <button type="button" onClick={() => setEditUser(null)} className="btn-secondary">Cancel</button>
                    </div>
                </form>
            </div>
        );
    }

    return (
        <div>
            <h2 className="text-2xl font-bold mb-6">{t('admin.manageUsers')}</h2>
            <div className="bg-white border rounded overflow-x-auto">
                <table>
                    <thead>
                        <tr>
                            <th>{t('admin.userDetails')}</th>
                            <th>{t('admin.role')}</th>
                            <th>{t('appointments.action')}</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map(u => (
                            <tr key={u.id}>
                                <td>
                                    <div className="font-medium">{u.name}</div>
                                    <div className="text-xs text-gray-500">{u.email}</div>
                                </td>
                                <td>
                                    <span className="badge badge-success">{u.role}</span>
                                </td>
                                <td className="flex gap-2">
                                    <button onClick={() => startEdit(u)} className="border border-black px-2 py-1 text-xs hover:bg-gray-100">{t('admin.updateUser')}</button>
                                    <button onClick={() => handleDelete(u.id)} className="border border-black px-2 py-1 text-xs hover:bg-red-100 text-red-600">{t('admin.deleteUser')}</button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
