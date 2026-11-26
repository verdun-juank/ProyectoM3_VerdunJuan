import {
    createMessage,
    limitMessages
} from "./utils.js";

// Clave utilizada para guardar la conversación.
const STORAGE_KEY = "dante-chat-history";

// Recuperar el historial guardado.
function loadMessages() {
    try {
        const savedMessages = localStorage.getItem(STORAGE_KEY);

        if (!savedMessages) {
            return [];
        }

        const parsedMessages = JSON.parse(savedMessages);

        return Array.isArray(parsedMessages)
            ? limitMessages(parsedMessages, 30)
            : [];

    } catch (error) {
        console.error("Error al recuperar el historial:", error);
        return [];
    }
}

// Historial de la conversación.
let messages = loadMessages();

// Guardar el historial en localStorage.
function saveMessages() {
    try {
        localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(messages)
        );
    } catch (error) {
        console.error("Error al guardar el historial:", error);
    }
}

// Agregar un mensaje al historial.
export function addMessage(sender, content) {
    const message = createMessage(sender, content);

    messages.push(message);

    // Conservar solamente los últimos 30 mensajes.
    messages = limitMessages(messages, 30);

    saveMessages();

    return message;
}

// Obtener todos los mensajes.
export function getMessages() {
    return [...messages];
}

// Limpiar el historial.
export function clearMessages() {
    messages = [];
    saveMessages();
}
