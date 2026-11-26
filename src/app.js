// ===================================
// 1. CONTENEDOR PRINCIPAL
// ===================================
import {
    addMessage,
    getMessages,
    clearMessages
} from "./chat.js";

const app = document.querySelector("#app");

// ===================================
// 2. VISTA HOME
// ===================================

function renderHome() {
    app.innerHTML = `
        <section class="home">
            <h1>Welcome to <span>Dante Chat</span></h1>

            <p>
                ¿Estás listo para hablar con el legendario
                cazador de demonios? Dante está esperando.
                Conversa con él y descubre su personalidad.
            </p>

            <a href="/chat" class="button" data-link>
                Comenzar a chatear
            </a>
        </section>
    `;
}

// ===================================
// 3. VISTA CHAT
// ===================================

function renderChat() {
    app.innerHTML = `
        <section class="chat">

            <div class="chat-header">

                <div class="dante-profile">
                    <img
                        src="./img/avatar.jpg"
                        alt="Dante"
                        class="dante-avatar"
                    >

                    <div class="dante-info">
                        <h2>Dante</h2>
                        <p>Devil May Cry 5</p>
                    </div>
                </div>

                <button type="button" id="new-chat" class="button">
                    Nueva conversación
                </button>

            </div>

            <div class="messages" id="messages"></div>

            <div id="typing" class="typing hidden">
                Dante está escribiendo...
            </div>

            <form class="chat-form" id="chat-form">
                <input
                    type="text"
                    id="message-input"
                    placeholder="Escribe un mensaje..."
                    autocomplete="off"
                    required
                >

                <button type="submit">
                    Enviar
                </button>
            </form>

        </section>
    `;

    const messagesContainer = document.querySelector("#messages");
    const chatForm = document.querySelector("#chat-form");
    const messageInput = document.querySelector("#message-input");
    const typing = document.querySelector("#typing");

    const newChatButton = document.querySelector("#new-chat");

    newChatButton.addEventListener("click", () => {
    const confirmClear = confirm(
        "¿Quieres comenzar una nueva conversación? Se borrará el historial actual."
    );

    if (!confirmClear) return;

    clearMessages();
    renderChat();
    });

    // Mostrar un mensaje en pantalla.
    function displayMessage(message) {
        const messageElement = document.createElement("div");

        messageElement.classList.add("message");

        if (message.sender === "user") {
            messageElement.classList.add("user-message");
        } else {
            messageElement.classList.add("dante-message");
        }

        messageElement.textContent = message.content;

        messagesContainer.appendChild(messageElement);
        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    // Recuperar los mensajes guardados.
    const history = getMessages();

    if (history.length === 0) {
        addMessage(
            "dante",
            "¡Hey! ¿Qué pasa? ¿Vienes a contratarme o simplemente quieres hablar?"
        );
    }

    getMessages().forEach(displayMessage);

// Enviar mensajes a Gemini.
chatForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const content = messageInput.value.trim();

    if (!content) return;

    // Guardar y mostrar el mensaje del usuario.
    const userMessage = addMessage("user", content);

    displayMessage(userMessage);

    // Limpiar el campo de texto.
    messageInput.value = "";

    // Mostrar indicador de escritura.
    typing.classList.remove("hidden");

    // Evitar nuevos envíos mientras esperamos.
    messageInput.disabled = true;

    try {
        // Enviar el mensaje a nuestra función de Vercel.
        const response = await fetch("/api/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                history: getMessages().slice(-30)
            })
        });

        const data = await response.json();

        // Comprobar si hubo un error.
        if (!response.ok) {
            throw new Error(data.error || "Error al comunicarse con Dante.");
        }

        // Guardar y mostrar la respuesta de Dante.
        const danteMessage = addMessage("dante", data.reply);

        displayMessage(danteMessage);

    } catch (error) {
        console.error("Error en el chat:", error);

        const errorMessage = addMessage(
            "dante",
            "¡Rayos! Parece que tengo problemas con la conexión. Inténtalo nuevamente."
        );

        displayMessage(errorMessage);

    } finally {
        // Ocultar indicador y habilitar el campo.
        typing.classList.add("hidden");
        messageInput.disabled = false;
        messageInput.focus();
    }
});

} // Cierre de renderChat()
// ===================================
// 4. VISTA ABOUT
// ===================================

function renderAbout() {
    app.innerHTML = `
        <section class="about">

            <h1>Acerca del proyecto</h1>

            <p>
                Dante Chat es una aplicación web que permite
                conversar con un personaje ficticio utilizando
                inteligencia artificial.
            </p>

            <p>
                El personaje elegido es Dante, protagonista
                de Devil May Cry 5, conocido por su humor,
                personalidad despreocupada y habilidades
                como cazador de demonios.
            </p>

            <p>
                La aplicación utiliza HTML, CSS, JavaScript,
                Google Gemini AI y Vercel Functions.
            </p>

        </section>
    `;
}

// ===================================
// 5. ROUTER
// ===================================

function renderRoute() {
    const path = window.location.pathname;

    switch (path) {
        case "/home":
            renderHome();
            break;

        case "/chat":
            renderChat();
            break;

        case "/about":
            renderAbout();
            break;

        default:
            navigateTo("/home", true);
            break;
    }
}

// ===================================
// 6. NAVEGACIÓN
// ===================================

function navigateTo(path, replace = false) {
    if (replace) {
        window.history.replaceState({}, "", path);
    } else {
        window.history.pushState({}, "", path);
    }

    renderRoute();
}

// ===================================
// 7. EVENTOS DE NAVEGACIÓN
// ===================================

// Detectar clics en los enlaces data-link.

document.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-link]");

    if (!link) return;

    // No interceptar clics con otros botones del mouse
    // ni enlaces abiertos en otra pestaña.
    if (
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
    ) {
        return;
    }

    event.preventDefault();

    navigateTo(link.getAttribute("href"));
});

// Detectar los botones atrás y adelante del navegador.

window.addEventListener("popstate", () => {
    renderRoute();
});

// ===================================
// 8. INICIAR APLICACIÓN
// ===================================

renderRoute();
