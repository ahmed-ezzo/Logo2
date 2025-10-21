import React, { useState, useCallback, useEffect } from 'react';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Header } from './components/Header';
import { InputForm } from './components/InputForm';
import { LogoGrid } from './components/LogoGrid';
import { LoadingSpinner } from './components/LoadingSpinner';
import { ErrorDisplay } from './components/ErrorDisplay';
import { Footer } from './components/Footer';
import { LogoType } from './types';
import { translations } from './constants/translations';
import { getDescriptionSuggestions, generateLogos } from './services/geminiService';

const AppContent: React.FC = () => {
    const { language } = useLanguage();
    const [brandName, setBrandName] = useState('');
    const [brandDescription, setBrandDescription] = useState('');
    const [logoType, setLogoType] = useState<LogoType>('combination');
    const [suggestedDescriptions, setSuggestedDescriptions] = useState<string[]>([]);
    const [generatedLogos, setGeneratedLogos] = useState<string[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [loadingMessage, setLoadingMessage] = useState('');
    const [error, setError] = useState<string | null>(null);

    const t = translations[language];

    useEffect(() => {
        document.documentElement.lang = language;
        document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    }, [language]);

    const handleGetSuggestions = useCallback(async () => {
        if (!brandName.trim()) {
            setError(t.errorBrandName);
            return;
        }
        setIsLoading(true);
        setLoadingMessage(t.loadingSuggestions);
        setError(null);
        setSuggestedDescriptions([]);
        try {
            const suggestions = await getDescriptionSuggestions(brandName, language);
            setSuggestedDescriptions(suggestions);
        } catch (err) {
            console.error(err);
            setError(t.errorSuggestions);
        } finally {
            setIsLoading(false);
        }
    }, [brandName, language, t]);

    const handleGenerateLogos = useCallback(async () => {
        if (!brandName.trim() || !brandDescription.trim()) {
            setError(t.errorBrandNameAndDesc);
            return;
        }
        setIsLoading(true);
        setLoadingMessage(t.loadingLogos);
        setError(null);
        try {
            const logos = await generateLogos(brandName, brandDescription, logoType);
            setGeneratedLogos(prevLogos => [...logos, ...prevLogos]);
        } catch (err) {
            console.error(err);
            setError(t.errorGeneration);
        } finally {
            setIsLoading(false);
        }
    }, [brandName, brandDescription, logoType, t]);

    return (
        <div className="min-h-screen w-full bg-gradient-to-br from-[#4a00e0] to-[#8e2de2] text-white p-4 sm:p-8 overflow-x-hidden flex flex-col">
            <div className="max-w-7xl mx-auto w-full flex flex-col flex-grow">
                <Header />
                <main className="mt-8 sm:mt-16 flex-grow">
                    <h1 className="text-4xl sm:text-6xl font-black text-center tracking-tight leading-tight">
                        {t.title}
                    </h1>
                    <p className="text-center text-lg sm:text-xl text-gray-200 mt-4 max-w-3xl mx-auto">
                       {t.subtitle}
                    </p>
                    <InputForm
                        brandName={brandName}
                        setBrandName={setBrandName}
                        brandDescription={brandDescription}
                        setBrandDescription={setBrandDescription}
                        logoType={logoType}
                        setLogoType={setLogoType}
                        onGetSuggestions={handleGetSuggestions}
                        onGenerate={handleGenerateLogos}
                        suggestedDescriptions={suggestedDescriptions}
                        isLoading={isLoading}
                    />
                    {error && <ErrorDisplay message={error} />}
                    {isLoading && <LoadingSpinner message={loadingMessage} />}
                    {generatedLogos.length > 0 && (
                        <LogoGrid logos={generatedLogos} />
                    )}
                </main>
                <Footer />
            </div>
        </div>
    );
};

const App: React.FC = () => (
    <LanguageProvider>
        <AppContent />
    </LanguageProvider>
);

export default App;
