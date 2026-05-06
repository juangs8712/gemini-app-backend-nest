import { GoogleGenAI } from "@google/genai";
import { BasicPromptDto } from "../dtos/basic-prompt.dto";

// -----------------------------------------------------
export const basicPromptUseCase = async (ai: GoogleGenAI, basicPromptDto: BasicPromptDto) => {

    const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: basicPromptDto.prompt,
        config: {
            systemInstruction: `
                Responde unicamente en español
                En formato markdown
                Usa negritas de esta forma __
                Usa el sistema métrico decimal
            `
        }
    });

    return response.text;
}
// -----------------------------------------------------