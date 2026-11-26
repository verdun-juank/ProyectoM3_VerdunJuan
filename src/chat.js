
import {
    createMessage,
    limitMessages
} from "./utils.js";

// Historial de la conversación.
let messages = [];

// Agregar un mensaje al historial.
export function addMessage(sender, content) {
    const message = createMessage(sender, content);

    messages.push(message);

    // Conservar solamente los últimos 30 mensajes.
    messages = limitMessages(messages, 30);

    return message;
}

// Obtener todos los mensajes.
export function getMessages() {
    return [...messages];
}

// Limpiar el historial.
export function clearMessages() {
    messages = [];
}
