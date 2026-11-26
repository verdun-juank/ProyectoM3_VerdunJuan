# Dante Chat

Aplicación web de chat que permite conversar con **Dante**, personaje de la saga *Devil May Cry*, utilizando inteligencia artificial mediante Google Gemini.

El proyecto está desarrollado como una Single Page Application (SPA), con una interfaz responsive inspirada en la estética de *Devil May Cry 5*.

## Personaje

**Dante** es uno de los protagonistas de la saga *Devil May Cry*. Es un cazador de demonios conocido por su personalidad despreocupada, su humor sarcástico y su confianza durante los combates.

En esta aplicación, Dante puede mantener conversaciones en español, responder preguntas e interactuar con el usuario manteniendo su personalidad característica.

La verdad me sorprendio este proyecto integrador justo venia con ganas de hacer una pagina para uno de mis personajes favoritos, me encanta la saga y en las capturas hago algunas preguntas sobre el personaje y me sorpende su respuesta ya que tony redgrave era un alias que dante usaba antes y la infromacion es correcta la verdad me encanto hacer este proyecto



## Tecnologías utilizadas

- HTML5
- CSS3
- JavaScript
- Vite
- Google Gemini AI
- Vercel Serverless Functions
- Vitest

## Requisitos previos

Para ejecutar el proyecto localmente necesitas:

- Node.js
- npm
- Una cuenta de Google AI Studio para obtener una API Key de Gemini.
- Vercel CLI.

## Instalación y ejecución local

1. Clonar el repositorio:

```bash
git clone https://github.com/verdun-juank/ProyectoM3_VerdunJuan
```

2. Entrar en la carpeta del proyecto:

```bash
cd dante-chat
```

3. Instalar las dependencias:

```bash
npm install
```

4. Crear un archivo `.env` en la raíz del proyecto y configurar la variable:

```env
GEMINI_API_KEY=tu_api_key
```

5. Ejecutar el proyecto con Vercel:

```bash
npx vercel dev
```

6. Abrir en el navegador la dirección local que indique la terminal.

## Variables de entorno

El proyecto utiliza la siguiente variable:

| Variable | Descripción |
|---|---|
| `GEMINI_API_KEY` | Clave de acceso a Google Gemini AI |

El archivo `.env.example` contiene un ejemplo de configuración sin credenciales reales.

**Importante:** El archivo `.env` contiene información privada y no debe subirse al repositorio.

## Tests automatizados

Los tests están desarrollados con Vitest.

Para ejecutar los tests:

```bash
npm run test:run
```

Para ejecutar Vitest en modo interactivo:

```bash
npm test
```

## Despliegue en Vercel

1. Subir el proyecto a un repositorio de GitHub.
2. Iniciar sesión en Vercel.
3. Importar el repositorio desde GitHub.
4. Configurar la variable de entorno `GEMINI_API_KEY` en los ajustes del proyecto de Vercel.
5. Realizar el despliegue.
6. Comprobar que la aplicación y la comunicación con Gemini funcionen correctamente.


## Capturas de pantalla

### Diseño actual

**Versión de escritorio**

![Dante Chat - Desktop](docs/img6.png)

**Versión tablet**

![Dante Chat - Tablet](docs/t1.png)
![Dante Chat - Tablet 2](docs/t2.png)

**Versión móvil**

![Dante Chat - Mobile](docs/m1.png)
![Dante Chat - Mobile](docs/m2.png)

### Chat funcionando

![Conversación con Dante](docs/img3.png)
![Conversación con Dante en vercel](docs/img7.png)

### Evolución del diseño

Cambie el diseño anterior por que me base en la pagina de un mod de devil may cry 3 crimson o intente hacer algo mas o menos parecido pero no me convecio y como elegi al dante del 5 me base mas en el diseño del menu del juego y en algunos colores rojos de dante y quedo un mejor diseño
por si estas interesado en la pagina o el mod https://dmc3crimson.github.io/

**Diseño anterior**
![Diseño basado](docs/img0.png)
![Diseño anterior 1](docs/img1.png)
![Diseño anterior 2](docs/img2.png)

**Diseño actualizado**
![Diseño basado](docs/menu.png)
![Diseño actualizado](docs/img4.png)
![Diseño actualizado 2](docs/img5.png)

## Aplicación desplegada

URL pública: (https://dante-chat.vercel.app/)

## Uso de inteligencia artificial

Durante el desarrollo se utilizó ChatGPT como herramienta de apoyo para:

- Planificar la estructura y las funcionalidades del proyecto.
- Resolver dudas sobre JavaScript, Vite y Vercel.
- Implementar y configurar la conexión con Google Gemini AI.
- Diseñar y mejorar la interfaz visual.
- Crear y revisar tests automatizados.
- Detectar y solucionar errores durante el desarrollo.

Google Gemini AI se utiliza como motor de inteligencia artificial para generar las respuestas de Dante dentro de la aplicación.

El código fue revisado, probado y adaptado durante el proceso de desarrollo.

