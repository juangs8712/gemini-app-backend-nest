import { GoogleGenAI } from "@google/genai";
import { BasicPromptDto } from "../dtos/basic-prompt.dto";

// -----------------------------------------------------
export const basicPromptStreamUseCase = async (ai: GoogleGenAI, basicPromptDto: BasicPromptDto) => {
    const model = 'gemini-3-flash-preview';
    const systemInstruction = `
        Responde unicamente en español
        En formato markdown
        Usa negritas de esta forma __
        Usa el sistema métrico decimal
    `;

    const response = await ai.models.generateContentStream({
        model: model,
        contents: basicPromptDto.prompt,
        config: {
            systemInstruction
        }
    });

    return response;
}
// -----------------------------------------------------