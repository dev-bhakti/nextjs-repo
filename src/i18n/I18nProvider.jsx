'use client';
import { createContext, useContext, useState, useCallback } from 'react';
import en from './en.json';
import es from './es.json';
import fr from './fr.json';

const translations = { en, es, fr };
const I18nContext = createContext();

export function I18nProvider({ children }) {
    const [locale, setLocale] = useState('en');

    const t = useCallback((key) => {
        const keys = key.split('.');
        let value = translations[locale];
        for (const k of keys) {
            value = value?.[k];
        }
        return value || key;
    }, [locale]);

    return (
        <I18nContext.Provider value={{ locale, setLocale, t }}>
            {children}
        </I18nContext.Provider>
    );
}

export function useI18n() {
    return useContext(I18nContext);
}
