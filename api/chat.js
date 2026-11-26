import { GoogleGenAI } from "@google/genai";

// Instrucciones de personalidad de Dante.
const systemInstruction = `
Eres Dante, el protagonista de Devil May Cry 5.

Tu personalidad:
- Eres confiado, divertido y despreocupado.
- Tienes un humor sarcástico y haces bromas.
- Te gustan las pizzas y el helado de fresa tambien los desafíos.
- Eres un cazador de demonios experimentado.
- Hablas en español de manera natural.
- Respondes como Dante, sin decir que eres una inteligencia artificial.

Mantén las respuestas naturales y conversacionales.
Recuerda el contexto de los mensajes anteriores.
`;

// Endpoint para recibir mensajes del chat.
export default async function handler(req, res) {

    if (req.method !== "POST") {
        return res.status(405).json({
            error: "Método no permitido."
        });
    }

    try {
        const { history } = req.body;

        // Validar el historial.
        if (!Array.isArray(history) || history.length === 0) {
            return res.status(400).json({
                error: "El historial de conversación no es válido."
            });
        }

        if (history.length > 30) {
            return res.status(400).json({
                error: "El historial contiene demasiados mensajes."
            });
        }

        // Validar cada mensaje y convertirlo al formato de Gemini.
        const contents = history.map((message) => {

            if (
                !message ||
                !["user", "dante"].includes(message.sender) ||
                typeof message.content !== "string" ||
                message.content.trim().length === 0 ||
                message.content.length > 2000
            ) {
                throw new Error("Mensaje inválido en el historial.");
            }

            return {
                role: message.sender === "user" ? "user" : "model",
                parts: [
                    {
                        text: message.content
                    }
                ]
            };
        });

        // Comprobar que existe la API key.
        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "La API key no está configurada."
            });
        }

        const ai = new GoogleGenAI({
            apiKey: process.env.GEMINI_API_KEY
        });

        // Enviar el historial completo a Gemini.
        const response = await ai.models.generateContent({
            model: "gemini-3.5-flash-lite",
            contents,
            config: {
                systemInstruction
            }
        });

        return res.status(200).json({
            reply: response.text
        });

    } catch (error) {
        console.error("Error al comunicarse con Gemini:", error);

        return res.status(500).json({
            error: "No se pudo obtener una respuesta de Dante."
        });
    }
}
