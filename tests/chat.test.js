
import { describe, it, expect, beforeEach } from "vitest";

import {
    addMessage,
    getMessages,
    clearMessages
} from "../src/chat.js";

// Limpiar el historial antes de cada test.
beforeEach(() => {
    clearMessages();
});

describe("Administración del chat", () => {

    // TEST 1
    it("debe agregar un mensaje al historial", () => {
        addMessage("user", "Hola Dante");

        const messages = getMessages();

        expect(messages).toHaveLength(1);
        expect(messages[0].content).toBe("Hola Dante");
    });

    // TEST 2
    it("debe guardar mensajes de diferentes remitentes", () => {
        addMessage("user", "Hola Dante");
        addMessage("dante", "¡Hey! ¿Qué pasa?");

        const messages = getMessages();

        expect(messages).toHaveLength(2);
        expect(messages[0].sender).toBe("user");
        expect(messages[1].sender).toBe("dante");
    });

    // TEST 3
    it("debe devolver una copia del historial", () => {
        addMessage("user", "Hola");

        const messages = getMessages();

        messages.push({ content: "Mensaje externo" });

        expect(getMessages()).toHaveLength(1);
    });

    // TEST 4
    it("debe limpiar el historial", () => {
        addMessage("user", "Hola Dante");

        clearMessages();

        expect(getMessages()).toHaveLength(0);
    });

    // TEST 5
    it("debe conservar solamente los últimos 30 mensajes", () => {
        for (let i = 1; i <= 35; i++) {
            addMessage("user", `Mensaje ${i}`);
        }

        const messages = getMessages();

        expect(messages).toHaveLength(30);
        expect(messages[0].content).toBe("Mensaje 6");
        expect(messages[29].content).toBe("Mensaje 35");
    });

});
