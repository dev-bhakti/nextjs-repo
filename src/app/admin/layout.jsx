'use client';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import axios from 'axios';
import { useSelector } from 'react-redux';
import { useRouter } from 'next/navigation';
import { useI18n } from '../../i18n/I18nProvider';

export default function AdminLayout({ children }) {
    return (
        <div className="flex gap-6 min-h-[60vh]">
            <AdminSidebar />
            <div className="flex-1">
                {children}
            </div>
        </div>
    );
}

function AdminSidebar() {
    const { t } = useI18n();
    return (
        <aside className="w-48 bg-white border border-gray-200 rounded p-4 flex-shrink-0">
            <h3 className="text-sm font-bold text-gray-500 mb-4">Admin sidebar</h3>
            <nav className="flex flex-col gap-2">
                <Link href="/admin" className="text-sm font-medium text-gray-700 hover:text-blue-600 border-b pb-2">
                    {t('admin.dashboard')}
                </Link>
                <Link href="/admin/users" className="text-sm font-medium text-gray-700 hover:text-blue-600 border-b pb-2">
                    {t('admin.manageUsers')}
                </Link>
                <Link href="/admin/properties" className="text-sm font-medium text-gray-700 hover:text-blue-600 border-b pb-2">
                    {t('admin.manageProperty')}
                </Link>
                <Link href="/admin/appointments" className="text-sm font-medium text-gray-700 hover:text-blue-600">
                    {t('admin.manageAppointments')}
                </Link>
            </nav>
        </aside>
    );
}
