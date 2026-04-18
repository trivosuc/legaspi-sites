import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY! });

export async function getLegazpiWeather() {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: "What is the current weather in Legazpi City, Albay, Philippines right now? Return the data in JSON format with fields: temp (number), condition (string), humidity (number), windSpeed (number), icon (string - one of: sun, cloud, rain, storm).",
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            temp: { type: Type.NUMBER },
            condition: { type: Type.STRING },
            humidity: { type: Type.NUMBER },
            windSpeed: { type: Type.NUMBER },
            icon: { type: Type.STRING }
          },
          required: ["temp", "condition", "humidity", "windSpeed", "icon"]
        },
        tools: [{ googleSearch: {} }],
        toolConfig: { includeServerSideToolInvocations: true }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error fetching weather:", error);
    // Fallback static data
    return {
      temp: 29,
      condition: "Partly Cloudy",
      humidity: 75,
      windSpeed: 12,
      icon: "cloud"
    };
  }
}

export async function planItinerary(userPreferences: string) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Plan a one-day itinerary for a visitor in Legazpi City based on these preferences: "${userPreferences}". Return a JSON object with fields: name (plan name) and items (array of objects with fields: id, time, activity, location).`,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            name: { type: Type.STRING },
            items: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  id: { type: Type.STRING },
                  time: { type: Type.STRING },
                  activity: { type: Type.STRING },
                  location: { type: Type.STRING }
                },
                required: ["id", "time", "activity", "location"]
              }
            }
          },
          required: ["name", "items"]
        }
      }
    });

    return JSON.parse(response.text.trim());
  } catch (error) {
    console.error("Error planning itinerary:", error);
    return null;
  }
}
