import { GoogleGenAI, Type } from "@google/genai";
import type { Language, LogoType } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

export const getDescriptionSuggestions = async (brandName: string, lang: Language): Promise<string[]> => {
    const prompt = `Based on the brand name '${brandName}', generate 3 short, creative brand descriptions in ${lang === 'ar' ? 'Arabic' : 'English'}, suitable for a logo design brief. Return the result as a JSON array of 3 strings. Example: ["description 1", "description 2", "description 3"]`;

    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING
                }
            }
        },
    });
    
    const jsonStr = response.text.trim();
    const suggestions = JSON.parse(jsonStr);
    return suggestions.slice(0, 3);
};

const getStylePrompt = (logoType: LogoType, brandName: string): string => {
    switch (logoType) {
        case 'pictorial':
            return `For each of the 4 concepts, describe a unique pictorial mark. This should be a simple, iconic, stylized image of a generic, real-world object that relates to the brand. The brand name "${brandName}" should be placed cleanly next to or below the mark. Think of the Apple logo (fruit) or the Twitter bird (animal). Avoid complex scenes or specific trademarked objects.`;
        case 'abstract':
            return `For each of the 4 concepts, describe a unique abstract logo mark. This should be a custom geometric or organic shape that represents the brand's values conceptually, not literally. Styles could be inspired by Pepsi's globe or Airbnb's 'Bélo'. The brand name "${brandName}" should be integrated elegantly.`;
        case 'mascot':
            return `For each of the 4 concepts, describe a unique and friendly mascot character logo. The character should be a simple, non-realistic, abstract creature or an anthropomorphic object that embodies the brand's personality. Avoid depicting realistic humans. Styles could range from illustrative like the Pillsbury Doughboy to a modern, simple character.`;
        case 'wordmark':
            return `For each of the 4 concepts, describe a unique wordmark logo. This should be a typography-focused design using the full brand name "${brandName}". Explore different font styles: one clean and modern like Uber, one elegant and classic like CNN, one friendly and rounded, one bold and impactful.`;
        case 'lettermark':
            return `For each of the 4 concepts, describe a unique lettermark or monogram logo using the initials of "${brandName}". The letters should be creatively intertwined or styled. Think of logos like IBM, FedEx, or Louis Vuitton. The design should be memorable and clever.`;
        case 'letterform':
            return `For each of the 4 concepts, describe a unique letterform logo. This should focus on a single, highly stylized letter (likely the first letter of "${brandName}"). The design should be artistic, clean, and powerful enough to stand on its own, like the McDonald's 'M' or the WordPress 'W'. The letter itself is the art; avoid adding complex backgrounds or surrounding elements.`;
        case 'combination':
            return `For each of the 4 concepts, describe a unique combination mark that includes both a symbol (pictorial or abstract) and a wordmark for "${brandName}". The elements should be well-balanced and work together harmoniously. Think of brands like Taco Bell or Toblerone.`;
        case 'emblem':
            return `For each of the 4 concepts, describe a unique emblem logo. The brand name "${brandName}" should be integrated within a clean, modern containing shape like a crest, seal, or badge. Styles can be classic but simplified like Starbucks or modern and bold like the Superman shield. Avoid overly intricate details.`;
        case 'dynamic':
            return `For each of the 4 concepts, describe a unique, versatile, and adaptable logo concept. Focus on a core, simple symbol or wordmark for "${brandName}" that is strong but can be presented in various colors, patterns, or contexts. The designs should feel modern and flexible, suitable for a brand that evolves.`;
        default:
            return `For each of the 4 concepts, describe a unique visual style inspired by the branding of famous companies. The logo should incorporate the brand name "${brandName}".`;
    }
}

export const generateLogos = async (brandName: string, brandDescription: string, logoType: LogoType): Promise<string[]> => {
    // Step 1: Use Gemini to generate 4 distinct logo concept descriptions.
    const logoStylePrompt = getStylePrompt(logoType, brandName);

    const descriptionGenerationPrompt = `You are an expert logo designer. Based on the following brand details, generate 4 distinct and creative logo concept descriptions in English.
- Brand Name: "${brandName}"
- Brand Description: "${brandDescription}"
- Desired Logo Type: "${logoType}"

INSTRUCTIONS FOR THE CONCEPTS:
${logoStylePrompt}

IMPORTANT RULES FOR DESCRIPTIONS:
- The descriptions must be safe for work and suitable for a general audience.
- Avoid any mention of realistic human figures, faces, or body parts. Focus on abstract characters, objects, or symbols.
- Avoid overly complex scenes. The focus should be a single, clean logo concept.

Provide the output as a JSON array of 4 detailed strings. Each string should be a description of one logo concept, ready to be used in an image generation prompt.`;
    
    const descriptionGenResponse = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: descriptionGenerationPrompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: {
                type: Type.ARRAY,
                items: {
                    type: Type.STRING,
                    description: "A detailed description of a single logo concept."
                }
            }
        },
    });
    
    const jsonStr = descriptionGenResponse.text.trim();
    const logoDescriptions = JSON.parse(jsonStr) as string[];

    if (logoDescriptions.length < 4) {
        throw new Error("AI failed to generate enough logo descriptions.");
    }

    // Step 2: Generate 4 individual logos in parallel using the generated descriptions.
    const logoPromises = logoDescriptions.map(description => {
        const prompt = `A professional logo for a brand named "${brandName}". Concept: ${description}. The logo should be in a clean, modern, vector style on a solid white background, suitable for a corporate brand. Do not add any extra text besides the brand name if it's explicitly part of the concept.`;

        return ai.models.generateImages({
            model: 'imagen-4.0-generate-001',
            prompt: prompt,
            config: {
                numberOfImages: 1,
                outputMimeType: 'image/png',
                aspectRatio: '1:1',
            },
        });
    });

    // Use Promise.allSettled to handle individual failures gracefully.
    const imageGenResults = await Promise.allSettled(logoPromises);

    const logos: string[] = [];
    imageGenResults.forEach((result, index) => {
        if (result.status === 'fulfilled') {
            const response = result.value;
            if (response.generatedImages && response.generatedImages.length > 0) {
                const base64ImageBytes = response.generatedImages[0].image.imageBytes;
                logos.push(`data:image/png;base64,${base64ImageBytes}`);
            } else {
                console.warn(`Imagen API returned a successful response but no image for concept ${index + 1}.`, response);
            }
        } else {
            // Log the error for the failed promise but continue processing others.
            console.error(`Failed to generate logo for concept ${index + 1}:`, result.reason);
        }
    });

    // If no logos were generated at all, throw an error to notify the user.
    if (logos.length === 0) {
        throw new Error("The AI failed to generate any logos. This could be due to a temporary issue or the prompt being rejected. Please try modifying your description or trying again later.");
    }
    
    return logos;
};