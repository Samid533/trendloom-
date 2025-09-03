
import { GoogleGenAI } from "@google/genai";
import { dataService } from './mockData';

const getStyleSuggestion = async (prompt: string, companyName: string): Promise<string> => {
    // This check is for the web app environment where the API key is set externally.
    if (!process.env.API_KEY) {
        console.warn("API_KEY environment variable not set. Using mock response.");
        return new Promise(resolve => setTimeout(() => resolve("For a casual beach party, I recommend a light summer dress from our Women's Clothware and a pair of comfortable Heeled Sandals from our Footware collection. For men, our Classic Tee and Chino Pants are a great choice."), 1000));
    }

    try {
        const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
        const allProducts = await dataService.getProducts();
        const productNames = allProducts.map(p => `${p.name} (${p.category} - ${p.subCategory})`).join(', ');

        const systemInstruction = `You are a friendly and helpful fashion style advisor for an e-commerce store named ${companyName}. 
        Your goal is to provide concise and practical style suggestions based on the user's query.
        You should recommend products that exist in our catalog.
        Keep your response to 2-3 sentences.
        Available products: ${productNames}`;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                systemInstruction: systemInstruction,
                temperature: 0.7,
                topP: 1,
                topK: 32,
            },
        });

        return response.text;
    } catch (error) {
        console.error("Error fetching style suggestion from Gemini API:", error);
        return "I'm having a little trouble thinking of the perfect outfit right now. Please try again in a moment!";
    }
};

export { getStyleSuggestion };
