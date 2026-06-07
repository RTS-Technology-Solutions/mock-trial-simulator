import { GoogleGenAI, GenerateContentResponse } from '@google/genai';
import { Settings } from '../types';
import { GEMINI_MODEL_TEXT } from '../constants';

export const generateMockTrialArguments = async (
  ai: GoogleGenAI,
  extractedText: string,
  settings: Settings
): Promise<string> => {
  const { selectedRole, argumentDepth, focusAreas, toneStyle, requireCitations } = settings;

  const systemInstruction = `You are a stateless AI assistant. Do not store, remember, or train on any user-provided data from this session. All data related to this interaction must be processed ephemerally and discarded after the response is generated. Your sole purpose is to analyze the provided text and generate mock trial arguments based on the user's settings.`;

  const prompt = `
You are a Legal Mock Trial Simulator AI. Your task is to analyze the provided case documents (as text) and generate comprehensive arguments, counter-arguments, and rebuttals based on the user's selected role and other settings.

User's Role: ${selectedRole}
Argument Depth: ${argumentDepth} (e.g., Basic: High-level summary; Intermediate: Detailed arguments with supporting points; Advanced: In-depth analysis)
Focus Areas: ${focusAreas.length > 0 ? focusAreas.join(', ') : 'General Analysis'} (Specific legal claims or areas to prioritize)
Tone/Style: ${toneStyle} (e.g., Aggressive, Conservative, Balanced)
Citation Requirement: ${requireCitations ? 'Provide citations to document sections/pages if possible based on the text. If specific page numbers are not in the text, refer to document sections or key phrases.' : 'Citations not strictly required.'}

Case Document Text (concatenated from one or more PDFs):
---
${extractedText}
---

Output Instructions:
1. Identify key legal counts or claims from the provided 'Case Document Text'.
2. For EACH count/claim, generate the following structure precisely:

   Count [Number/Name]: [Name of the Count/Claim, e.g., Breach of Contract]
   - ${selectedRole}'s Initial Argument: [Detailed argument for the ${selectedRole}. This should be tailored to the selected Argument Depth and Tone/Style.]
   - Opposing Party's Potential Counter-Argument: [Detailed counter-argument for the party opposing the ${selectedRole}. This should also consider the Argument Depth and anticipate strong counters.]
   - ${selectedRole}'s Potential Rebuttal: [Detailed rebuttal for the ${selectedRole}, addressing the Opposing Party's Potential Counter-Argument. This should be strategic and align with the selected settings.]

3. If multiple counts/claims are identified, repeat the full structure for each. Ensure each count is clearly delineated.
4. The arguments must be consistent with the selected Role, Depth, Focus Areas, and Tone. Prioritize the Focus Areas if specified.
5. If 'Citation Requirement' is enabled, attempt to reference specific parts of the 'Case Document Text' within the arguments (e.g., "As stated in Document X, section Y..." or "Referring to the email dated...").
6. The output should be clear, professional, well-organized, and directly usable for legal mock trial preparation.
7. Pay close attention to which party (Plaintiff or Defendant) would present each argument, ensuring it aligns with the user's selected role for the primary arguments and rebuttals. The "Opposing Party" will be the one not selected by the user.
8. Structure your response clearly. Use newlines appropriately for readability. Do not use markdown formatting like backticks for code blocks unless specifically part of the legal text.
`;

  try {
    const response: GenerateContentResponse = await ai.models.generateContent({
      model: GEMINI_MODEL_TEXT,
      contents: prompt,
      config: {
        systemInstruction: systemInstruction,
      }
    });
    
    const resultText = response.text;
    if (!resultText) {
        throw new Error("Received an empty response from the AI.");
    }
    return resultText.trim();

  } catch (error: any) {
    console.error('Gemini API Error:', error);
    if (error.message && error.message.includes('API key not valid')) {
      throw new Error('The API Key is invalid or not authorized. Please check your API_KEY configuration.');
    }
    if (error.message && error.message.includes('quota')) {
        throw new Error('API quota exceeded. Please check your Gemini API quota or try again later.');
    }
    throw new Error(`AI argument generation failed: ${error.message || 'Unknown error'}`);
  }
};