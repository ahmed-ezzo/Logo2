
import React from 'react';
import { LogoType } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
import { translations } from '../constants/translations';

const IconPictorial = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path d="M12 2.5a5.5 5.5 0 0 1 3.096 10.047 9.005 9.005 0 0 1 5.9 8.181.75.75 0 1 1-1.499.044 7.5 7.5 0 0 0-14.993 0 .75.75 0 1 1-1.5-.044 9.005 9.005 0 0 1 5.9-8.181A5.5 5.5 0 0 1 12 2.5ZM8 8a4 4 0 1 0 8 0 4 4 0 0 0-8 0Z" /></svg>;
const IconAbstract = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM9.854 9.854a.75.75 0 0 1 0-1.06l2.25-2.25a.75.75 0 0 1 1.06 1.06l-2.25 2.25a.75.75 0 0 1-1.06 0Zm-2.338 4.72.002-.002a.75.75 0 0 1 1.06 0l1.25 1.25a.75.75 0 0 1-1.06 1.06l-1.25-1.25a.75.75 0 0 1 0-1.06Zm7.572-2.338a.75.75 0 0 0-1.06-1.06l-1.25 1.25a.75.75 0 0 0 1.06 1.06l1.25-1.25Z" clipRule="evenodd" /></svg>;
const IconMascot = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25ZM8.25 10.5a.75.75 0 0 1 .75-.75h6a.75.75 0 0 1 0 1.5H9a.75.75 0 0 1-.75-.75Zm2.25 4.5a.75.75 0 0 0 0 1.5h3a.75.75 0 0 0 0-1.5h-3Z" clipRule="evenodd" /></svg>;
const IconWordmark = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path fillRule="evenodd" d="M4.5 6A1.5 1.5 0 0 1 6 4.5h12A1.5 1.5 0 0 1 19.5 6v1.5a.75.75 0 0 1-1.5 0V6h-4.5v12h1.5a.75.75 0 0 1 0 1.5h-4.5a.75.75 0 0 1 0-1.5h1.5V6H6v1.5a.75.75 0 0 1-1.5 0V6Z" clipRule="evenodd" /></svg>;
const IconLettermark = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path d="M4.5 4.5a3 3 0 0 0-3 3v9a3 3 0 0 0 3 3h9a3 3 0 0 0 3-3V8.625a3 3 0 0 0-1.04-2.228L9.94 2.872A3 3 0 0 0 7.5 4.5H4.5Z" /><path d="M15 10.125a3 3 0 0 0-1.04-2.228L9.94 4.372A3 3 0 0 0 7.5 6H9a3 3 0 0 1 3 3v1.5a3 3 0 0 1 3 3v3a3 3 0 0 0 3-3v-3a3 3 0 0 0-3-3h-1.5Z" /></svg>;
const IconLetterform = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path d="M12.378 1.602a.75.75 0 0 0-.756 0L3.031 6.226c-.429.248-.718.71-.745 1.215-.027.504.162.993.498 1.345l7.5 7.5a.75.75 0 0 0 1.06 0l7.5-7.5a1.875 1.875 0 0 0 .498-1.345.986.986 0 0 0-.745-1.215L12.378 1.602ZM12 4.141l4.243 2.45-2.122 3.674-4.243-2.45L12 4.141Z" /></svg>;
const IconCombination = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path fillRule="evenodd" d="M3 6a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v12a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V6Zm4.5 9a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm7.5 0a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3Zm-3-4.5a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z" clipRule="evenodd" /></svg>;
const IconEmblem = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 0 0-1.071 1.071l9 9a.75.75 0 0 0 1.071-1.071l-9-9ZM10.5 3.75a.75.75 0 0 0-1.5 0v16.5a.75.75 0 0 0 1.5 0V3.75Z" clipRule="evenodd" /></svg>;
const IconDynamic = () => <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 mx-auto mb-2"><path d="M12 1.5a.75.75 0 0 1 .75.75V3a.75.75 0 0 1-1.5 0V2.25A.75.75 0 0 1 12 1.5ZM18.05 4.912a.75.75 0 0 1 1.06 0l.708.707a.75.75 0 0 1-1.06 1.06l-.707-.707a.75.75 0 0 1 0-1.06ZM22.5 12a.75.75 0 0 1-.75.75H21a.75.75 0 0 1 0-1.5h.75a.75.75 0 0 1 .75.75ZM19.818 18.05a.75.75 0 0 1 0 1.06l-.707.707a.75.75 0 0 1-1.06-1.06l.707-.707a.75.75 0 0 1 1.06 0ZM12 22.5a.75.75 0 0 1-.75-.75V21a.75.75 0 0 1 1.5 0v.75a.75.75 0 0 1-.75.75ZM4.182 19.818a.75.75 0 0 1-1.06 0l-.707-.707a.75.75 0 1 1 1.06-1.06l.707.707a.75.75 0 0 1 0 1.06ZM1.5 12a.75.75 0 0 1 .75-.75H3a.75.75 0 0 1 0 1.5H2.25A.75.75 0 0 1 1.5 12ZM4.912 4.182a.75.75 0 0 1 0-1.06l.707-.707a.75.75 0 0 1 1.06 1.06l-.707.707a.75.75 0 0 1-1.06 0Z" /></svg>;

const logoTypeData: {
  type: LogoType;
  icon: React.ComponentType;
}[] = [
    { type: 'combination', icon: IconCombination },
    { type: 'pictorial', icon: IconPictorial },
    { type: 'abstract', icon: IconAbstract },
    { type: 'wordmark', icon: IconWordmark },
    { type: 'lettermark', icon: IconLettermark },
    { type: 'emblem', icon: IconEmblem },
    { type: 'mascot', icon: IconMascot },
    { type: 'letterform', icon: IconLetterform },
    { type: 'dynamic', icon: IconDynamic },
];

interface LogoTypeCardProps {
    type: LogoType;
    icon: React.ComponentType;
    isSelected: boolean;
    onSelect: () => void;
}

const LogoTypeCard: React.FC<LogoTypeCardProps> = ({ type, icon: Icon, isSelected, onSelect }) => {
    const { language } = useLanguage();
    const t = translations[language];

    const nameKey = type as keyof typeof t;
    const descriptionKey = `${type}Description` as keyof typeof t;

    return (
        <button
            onClick={onSelect}
            className={`p-4 rounded-xl text-center border-2 transition-all duration-200 h-full flex flex-col justify-center
                ${isSelected ? 'bg-white/20 border-white shadow-lg' : 'bg-white/5 border-white/20 hover:border-white/50 hover:bg-white/10'}`}
        >
            <Icon />
            <span className="font-bold text-sm sm:text-base text-white">{t[nameKey]}</span>
            <span className="text-xs text-gray-300 mt-1 hidden sm:block">{t[descriptionKey]}</span>
        </button>
    );
};


interface LogoTypeSelectorProps {
    selectedType: LogoType;
    onSelectType: (type: LogoType) => void;
}

export const LogoTypeSelector: React.FC<LogoTypeSelectorProps> = ({ selectedType, onSelectType }) => {
    return (
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4">
            {logoTypeData.map((item) => (
                <LogoTypeCard
                    key={item.type}
                    type={item.type}
                    icon={item.icon}
                    isSelected={selectedType === item.type}
                    onSelect={() => onSelectType(item.type)}
                />
            ))}
        </div>
    );
};
