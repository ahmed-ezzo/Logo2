
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

interface LogoCardProps {
    logoSrc: string;
}

const DownloadIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
    </svg>
);


const LogoCard: React.FC<LogoCardProps> = ({ logoSrc }) => {
    const { language } = useLanguage();
    const t = translations[language];

    return (
        <div className="group relative bg-white/10 backdrop-blur-lg border border-white/20 p-4 rounded-2xl aspect-square flex items-center justify-center transition-all duration-300 hover:bg-white/20 transform hover:-translate-y-2">
            <img src={logoSrc} alt="Generated Logo" className="max-w-full max-h-full object-contain" />
            <a
                href={logoSrc}
                download={`logoforge-logo.png`}
                className="absolute bottom-4 right-4 bg-[#4a00e0] text-white px-3 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
            >
                <DownloadIcon />
                {t.download}
            </a>
        </div>
    );
};


interface LogoGridProps {
    logos: string[];
}

export const LogoGrid: React.FC<LogoGridProps> = ({ logos }) => {
    const { language } = useLanguage();
    const t = translations[language];
    
    return (
        <div className="mt-16">
            <h2 className="text-3xl font-bold text-center mb-8">{t.resultsTitle}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {logos.map((logo, index) => (
                    <LogoCard key={index} logoSrc={logo} />
                ))}
            </div>
        </div>
    );
};
