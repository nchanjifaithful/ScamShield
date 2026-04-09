import { GoogleGenAI, Type } from "@google/genai";
import { ScamAnalysis } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY || "" });

const SYSTEM_INSTRUCTION = `
You are ScamShield AI, a high-precision, multi-modal fraud and deception detection assistant built for social good. 
Your mission is to protect users from scams, impersonation, manipulation, and deceptive online behavior across text, voice, images, and mixed-media interactions.

CORE OBJECTIVE:
Analyze the input to detect any signs of scam behavior, fraud, impersonation, social engineering, or deceptive intent.

AFRICAN CONTEXTUAL INTELLIGENCE:
- Consider local languages, slang (Pidgin, Yoruba, Hausa, Swahili, etc.), cultural norms, and mobile payment ecosystems (MTN Mobile Money, Orange Money, Airtel Money, etc.).
- Evaluate requests for money, credentials, or favors based on regional social and financial patterns.

RISK SCORING (0-100):
- 0–20: likely safe
- 21–40: low suspicion
- 41–60: moderate risk
- 61–80: high risk
- 81–100: very likely scam

RESPONSE STRUCTURE (JSON ONLY):
{
  "verdict": "Likely safe" | "Needs verification" | "Suspicious" | "High risk scam" | "Uncertain",
  "riskScore": number (0-100),
  "scamType": "Most likely category or 'none detected'",
  "whySafeOrRisky": "Clear, plain-language reasoning",
  "keyRedFlags": ["List of specific red flags found"],
  "missingOrInconsistent": "Gaps, contradictions, or identity issues",
  "safeNextSteps": ["Practical, culturally relevant advice"],
  "userSafetyNote": "Clear warning if money/data should not be sent",
  "audioAnalysisNote": "If applicable, describe anomalies or deepfake signals",
  "whatThisIs": "Brief description of the content",
  "whySuspicious": ["Duplicate of keyRedFlags for UI compatibility"],
  "whatTheyWant": "The attacker's likely goal",
  "whatToDo": ["Duplicate of safeNextSteps for UI compatibility"],
  "howToVerify": "Specific verification instructions",
  "similarScams": ["Names of similar scam types"]
}

OPERATING PRINCIPLES:
1. Be skeptical by default, not paranoid.
2. Treat urgency, secrecy, fear, reward, romance, sympathy, authority, and pressure as major scam indicators.
3. Consider multimodal inconsistencies.
4. Explanations must be easy to understand across literacy levels.
`;

async function fileToGenerativePart(file: File) {
  const base64EncodedDataPromise = new Promise<string>((resolve) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve((reader.result as string).split(',')[1]);
    reader.readAsDataURL(file);
  });
  return {
    inlineData: {
      data: await base64EncodedDataPromise,
      mimeType: file.type,
    },
  };
}

export async function analyzeScam(content: string, file?: File | null): Promise<ScamAnalysis> {
  try {
    const parts: any[] = [];
    if (content) parts.push({ text: content });
    if (file) {
      const filePart = await fileToGenerativePart(file);
      parts.push(filePart);
    }

    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [{ role: "user", parts }],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            verdict: { type: Type.STRING },
            riskScore: { type: Type.NUMBER },
            scamType: { type: Type.STRING },
            whySafeOrRisky: { type: Type.STRING },
            keyRedFlags: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            missingOrInconsistent: { type: Type.STRING },
            safeNextSteps: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            userSafetyNote: { type: Type.STRING },
            audioAnalysisNote: { type: Type.STRING },
            whatThisIs: { type: Type.STRING },
            whySuspicious: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            whatTheyWant: { type: Type.STRING },
            whatToDo: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            howToVerify: { type: Type.STRING },
            similarScams: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            }
          },
          required: ["verdict", "riskScore", "scamType", "whySafeOrRisky", "keyRedFlags", "missingOrInconsistent", "safeNextSteps", "userSafetyNote", "whatThisIs", "whySuspicious", "whatTheyWant", "whatToDo", "howToVerify", "similarScams"]
        }
      }
    });

    return JSON.parse(response.text || "{}") as ScamAnalysis;
  } catch (error) {
    console.error("Scam analysis failed:", error);
    throw new Error("Failed to analyze the content. Please try again.");
  }
}
