
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

const LanguageIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5h12M9 3v2m4 13-4-4m0 0l4-4m-4 4h12M3 17h12a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
    </svg>
);


const LogoIcon = () => (
     <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12.0001 18.26L4.94006 22.208L6.52006 14.278L0.560059 8.79199L8.74006 7.86199L12.0001 0.5L15.2601 7.86199L23.4401 8.79199L17.4801 14.278L19.0601 22.208L12.0001 18.26Z" />
    </svg>
);


export const Header: React.FC = () => {
    const { language, setLanguage } = useLanguage();
    const t = translations[language];

    const toggleLanguage = () => {
        const newLang = language === 'ar' ? 'en' : 'ar';
        setLanguage(newLang);
    };

    return (
        <header className="flex justify-between items-center">
            <div className="flex items-center gap-2">
                <LogoIcon/>
                <h1 className="text-2xl font-bold">{t.logoForgeAI}</h1>
            </div>
            <button
                onClick={toggleLanguage}
                className="flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full text-sm font-semibold hover:bg-white/20 transition-colors"
            >
                <LanguageIcon />
                <span>{t.switchLanguage}</span>
            </button>
        </header>
    );
};
