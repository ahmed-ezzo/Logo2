
export type Language = 'ar' | 'en';
export type LogoType =
  | 'pictorial'
  | 'abstract'
  | 'mascot'
  | 'wordmark'
  | 'lettermark'
  | 'letterform'
  | 'combination'
  | 'emblem'
  | 'dynamic';

export interface TranslationSet {
    title: string;
    subtitle: string;
    brandName: string;
    brandNamePlaceholder: string;
    brandDescription: string;
    brandDescriptionPlaceholder: string;
    needHelp: string;
    logoType: string;
    generate: string;
    generating: string;
    loadingSuggestions: string;
    loadingLogos: string;
    errorBrandName: string;
    errorBrandNameAndDesc: string;
    errorSuggestions: string;
    errorGeneration: string;
    resultsTitle: string;
    download: string;
    switchLanguage: string;
    logoForgeAI: string;
    developedBy: string;
    
    // New logo type names
    pictorial: string;
    abstract: string;
    mascot: string;
    wordmark: string;
    lettermark: string;
    letterform: string;
    combination: string;
    emblem: string;
    dynamic: string;

    // New logo type descriptions
    pictorialDescription: string;
    abstractDescription: string;
    mascotDescription: string;
    wordmarkDescription: string;
    lettermarkDescription: string;
    letterformDescription: string;
    combinationDescription: string;
    emblemDescription: string;
    dynamicDescription: string;
}

export type Translations = {
    [key in Language]: TranslationSet;
};