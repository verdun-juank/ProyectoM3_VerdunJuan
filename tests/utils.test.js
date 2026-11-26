
import { describe, it, expect } from "vitest";

import {
    cleanMessage,
    isValidMessage,
    limitMessages,
    createMessage
} from "../src/utils.js";

// ===================================
// TESTS DE UTILS.JS
// ===================================

describe("Funciones auxiliares", () => {

    // TEST 1
    it("debe eliminar los espacios de un mensaje", () => {
        const result = cleanMessage("  Hola Dante  ");

        expect(result).toBe("Hola Dante");
    });

    // TEST 2
    it("debe rechazar mensajes vacíos", () => {
        const result = isValidMessage("   ");

        expect(result).toBe(false);
    });

    // TEST 3
    it("debe conservar solamente los últimos mensajes", () => {
        const messages = [
            { content: "Mensaje 1" },
            { content: "Mensaje 2" },
            { content: "Mensaje 3" },
            { content: "Mensaje 4" }
        ];

        const result = limitMessages(messages, 2);

        expect(result).toHaveLength(2);
        expect(result[0].content).toBe("Mensaje 3");
        expect(result[1].content).toBe("Mensaje 4");
    });

    // TEST 4
    it("debe crear un mensaje con su estructura correcta", () => {
        const result = createMessage("user", "Hola Dante");

        expect(result).toHaveProperty("id");
        expect(result.sender).toBe("user");
        expect(result.content).toBe("Hola Dante");
        expect(result.timestamp).toBeInstanceOf(Date);
    });

});
