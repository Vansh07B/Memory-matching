import { GoogleGenAI } from "@google/genai";

export async function generateThemeImages(theme: string): Promise<string[]> {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || '' });

  const generateOne = async (index: number) => {
    try {
      // Add a small delay to avoid hitting rate limits when called in parallel/sequence
      await new Promise(resolve => setTimeout(resolve, index * 500));

      const specificPrompt = `A single unique, high-quality, square icon for a memory game. 
      Theme: ${theme}. 
      Icon subject: ${theme} object #${index + 1}. 
      Style: Vibrant, clean, centered on a solid background, high detail, 2D vector or 3D render style. 
      No text, no borders.`;

      const res = await ai.models.generateContent({
        model: 'gemini-2.5-flash-image',
        contents: specificPrompt,
        config: {
          imageConfig: {
            aspectRatio: "1:1",
          }
        }
      });
      
      if (res.candidates?.[0]?.content?.parts) {
        for (const part of res.candidates[0].content.parts) {
          if (part.inlineData) {
            return `data:image/png;base64,${part.inlineData.data}`;
          }
        }
      }
    } catch (e) {
      console.warn(`Failed to generate image ${index} for theme ${theme}:`, e);
    }
    // Fallback to a unique placeholder
    return `https://picsum.photos/seed/${theme}-${index}-${Math.random()}/200/200`;
  };

  // We use Promise.all but the internal delay helps stagger the requests
  const results = await Promise.all(Array.from({ length: 8 }).map((_, i) => generateOne(i)));
  return results.filter((url): url is string => url !== null);
}
