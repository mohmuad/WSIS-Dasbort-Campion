import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

export const WSIS_ACTION_LINES = [
  { id: "C1", name: "The role of public governance authorities and all stakeholders in the promotion of ICTs for development" },
  { id: "C2", name: "Information and communication infrastructure" },
  { id: "C3", name: "Access to information and knowledge" },
  { id: "C4", name: "Capacity building" },
  { id: "C5", name: "Building confidence and security in the use of ICTs" },
  { id: "C6", name: "Enabling environment" },
  { id: "C7_GA", name: "ICT Applications: E-government" },
  { id: "C7_BU", name: "ICT Applications: E-business" },
  { id: "C7_LE", name: "ICT Applications: E-learning" },
  { id: "C7_HE", name: "ICT Applications: E-health" },
  { id: "C7_EM", name: "ICT Applications: E-employment" },
  { id: "C7_EN", name: "ICT Applications: E-environment" },
  { id: "C7_AG", name: "ICT Applications: E-agriculture" },
  { id: "C7_SC", name: "ICT Applications: E-science" },
  { id: "C8", name: "Cultural diversity and identity, linguistic diversity and local content" },
  { id: "C9", name: "Media" },
  { id: "C10", name: "Ethical dimensions of the Information Society" },
  { id: "C11", name: "International and regional cooperation" },
];

export async function categorizeProject(description: string) {
  const prompt = `
    You are an expert in the WSIS (World Summit on the Information Society) framework.
    Given the following project description, identify which of the 18 WSIS Action Lines it most closely aligns with.
    Return only the ID (e.g., C1, C7_HE) and a brief 2-sentence explanation of why.

    Action Lines:
    ${WSIS_ACTION_LINES.map(al => `${al.id}: ${al.name}`).join("\n")}

    Project Description:
    "${description}"

    Format your response as JSON:
    {
      "actionLineId": "ID",
      "explanation": "..."
    }
  `;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text;
    if (!text) return null;
    return JSON.parse(text);
  } catch (error) {
    console.error("Gemini classification failed:", error);
    return null;
  }
}
