
/**
 * Limpia y valida el contenido de un mensaje.
 * @param {string} message
 * @returns {string}
 */
export function cleanMessage(message) {
    if (typeof message !== "string") {
        return "";
    }

    return message.trim();
}

/**
 * Comprueba si un mensaje tiene contenido.
 * @param {string} message
 * @returns {boolean}
 */
export function isValidMessage(message) {
    return typeof message === "string" && message.trim().length > 0;
}

/**
 * Limita la cantidad de mensajes del historial.
 * @param {Array} messages
 * @param {number} limit
 * @returns {Array}
 */
export function limitMessages(messages, limit = 30) {
    if (!Array.isArray(messages)) {
        return [];
    }

    return messages.slice(-limit);
}

/**
 * Convierte un mensaje en un objeto con su estructura estándar.
 * @param {string} sender
 * @param {string} content
 * @returns {Object}
 */
export function createMessage(sender, content) {
    return {
        id: crypto.randomUUID(),
        sender,
        content: cleanMessage(content),
        timestamp: new Date()
    };
}
