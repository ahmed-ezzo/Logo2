import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

export const Footer: React.FC = () => {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <footer className="text-center py-8 text-gray-300 text-sm">
            <p>
                {t.developedBy}{' '}
                <a
                    href="https://www.facebook.com/briefdesign1"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-white hover:underline"
                >
                    Ahmed Abo Al Ezz
                </a>
            </p>
        </footer>
    );
};
