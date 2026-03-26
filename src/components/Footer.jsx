'use client';
import { useI18n } from '../i18n/I18nProvider';

export default function Footer() {
    const { t } = useI18n();
    return (
        <footer className="bg-white border-t border-black py-2 mt-8">
            <div className="container mx-auto px-4 text-center text-sm font-bold font-serif text-gray-800">
                {t('footer.copyright')}
            </div>
        </footer>
    );
}
