
import React from 'react';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';
import { LogoType } from '../types';
import { LogoTypeSelector } from './LogoTypeSelector';

interface InputFormProps {
    brandName: string;
    setBrandName: (value: string) => void;
    brandDescription: string;
    setBrandDescription: (value: string) => void;
    logoType: LogoType;
    setLogoType: (value: LogoType) => void;
    onGetSuggestions: () => void;
    onGenerate: () => void;
    suggestedDescriptions: string[];
    isLoading: boolean;
}

export const InputForm: React.FC<InputFormProps> = ({
    brandName,
    setBrandName,
    brandDescription,
    setBrandDescription,
    logoType,
    setLogoType,
    onGetSuggestions,
    onGenerate,
    suggestedDescriptions,
    isLoading
}) => {
    const { language } = useLanguage();
    const t = translations[language];

    const handleSuggestionClick = (suggestion: string) => {
        setBrandDescription(suggestion);
    };

    return (
        <div className="mt-12 max-w-4xl mx-auto bg-white/10 backdrop-blur-lg border border-white/20 p-6 sm:p-8 rounded-2xl shadow-lg">
            <div className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label htmlFor="brandName" className="block text-sm font-medium text-gray-200">{t.brandName}</label>
                        <input
                            type="text"
                            id="brandName"
                            value={brandName}
                            onChange={(e) => setBrandName(e.target.value)}
                            placeholder={t.brandNamePlaceholder}
                            className="mt-1 block w-full bg-white/10 border border-white/20 rounded-md py-3 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-white/50 focus:outline-none"
                        />
                    </div>
                    <div>
                        <label htmlFor="brandDescription" className="block text-sm font-medium text-gray-200">{t.brandDescription}</label>
                        <textarea
                            id="brandDescription"
                            rows={1}
                            value={brandDescription}
                            onChange={(e) => setBrandDescription(e.target.value)}
                            placeholder={t.brandDescriptionPlaceholder}
                            className="mt-1 block w-full bg-white/10 border border-white/20 rounded-md py-3 px-4 text-white placeholder-gray-400 focus:ring-2 focus:ring-white/50 focus:outline-none"
                        />
                        <button
                            onClick={onGetSuggestions}
                            disabled={isLoading}
                            className="mt-2 text-sm text-gray-300 hover:text-white transition-colors disabled:opacity-50 disabled:cursor-not-allowed">
                            {t.needHelp}
                        </button>
                    </div>
                </div>

                {suggestedDescriptions.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                        {suggestedDescriptions.map((desc, i) => (
                            <button key={i} onClick={() => handleSuggestionClick(desc)} className="px-3 py-1 bg-white/20 rounded-full text-xs hover:bg-white/30 transition-colors">
                                {desc}
                            </button>
                        ))}
                    </div>
                )}
                
                <div>
                    <label className="block text-sm font-medium text-gray-200 mb-4">{t.logoType}</label>
                     <LogoTypeSelector selectedType={logoType} onSelectType={setLogoType} />
                </div>
            </div>
            <button
                onClick={onGenerate}
                disabled={isLoading}
                className="mt-8 w-full bg-white text-[#4a00e0] font-bold py-4 px-4 rounded-lg text-lg hover:bg-gray-200 transition-all transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:scale-100"
            >
                {isLoading ? t.generating : t.generate}
            </button>
        </div>
    );
};
