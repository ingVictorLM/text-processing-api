# Informe Técnico: API de Procesamiento de Texto - Nerds AI

Servicio REST desarrollado en **Node.js** bajo principios de **Clean Architecture**. El sistema está diseñado para ser modular, escalable y resistente a fallos, separando la lógica algorítmica de la capa de transporte HTTP.

---

## Estructura de Directorios

```plaintext
├── src/
│   ├── controllers/    # Gestión de peticiones y respuestas HTTP
│   ├── services/       # Implementación de algoritmos y lógica de negocio
│   ├── middlewares/    # Capa de validación y seguridad
│   ├── routes/         # Definición y ruteo de endpoints
│   ├── app.js          # Configuración del servidor y middlewares globales
│   └── server.js       # Punto de entrada y gestión del proceso
├── .env.example        # Plantilla de variables de entorno requeridas
├── package.json        # Dependencias y scripts del proyecto
└── README.md           # Documentación técnica
```

---

## Especificaciones del Stack

* **Runtime:** Node.js v18.0.0+
* **Framework:** Express.js
* **Seguridad:** Helmet, CORS, Express JSON Limit (50kb)
* **Logging:** Morgan (dev mode)

---

## Configuración (Variables de Entorno)

El proyecto utiliza un archivo `.env` para la configuración local. Se incluye un archivo `.env.example` como referencia.

| Variable | Descripción | Valor por defecto |
| :--- | :--- | :--- |
| `PORT` | Puerto en el que corre la API | `3000` |
| `NODE_ENV` | Entorno de ejecución (development/production) | `development` |

---

## Instalación y Despliegue

### Requisitos
* Node.js & NPM instalados.

### Procedimiento
1. **Instalación de dependencias:**
   ```bash
   npm install
   ```
2. **Ejecución en desarrollo:**
   ```bash
   npm run dev
   ```
3. **Ejecución en producción:**
   ```bash
   npm start
   ```

> El servicio escucha en el puerto definido por la variable de entorno `PORT` (vía archivo .env) o en el `3000` por defecto.

---

## Análisis de Requerimientos y Decisiones Técnicas

Durante la implementación se resolvieron discrepancias del documento base mediante las siguientes decisiones de ingeniería:

### 1. Resolución de Ambigüedad en Endpoints
Se detectó el uso inconsistente de `/text/manipulate` y `/text/transform`. Se habilitaron ambas rutas mapeadas al mismo controlador para garantizar compatibilidad total con la documentación del cliente.

### 2. Algoritmo de Inversión Jerárquica
Se implementó un motor basado en **expresiones regulares recursivas** para resolver paréntesis desde el nivel más profundo hacia el exterior, permitiendo generar el historial de pasos (`result: []`) solicitado.

### 3. Internacionalización (I18n)
Las expresiones regulares incluyen el rango Unicode `À-ÿ` para soportar caracteres especiales del español (tildes, eñes). Esto evita fallos en la **Capitalización Alternada** y en el conteo de **Palabras Únicas**.

### 4. Robustez y Producción (Shielding)
* **Validación de Capa:** Middleware dedicado para rechazar payloads inválidos antes de procesar lógica de negocio.
* **Gestión de Memoria:** Límite de carga JSON para mitigar ataques de agotamiento de recursos.
* **Graceful Shutdown:** Captura de señales `SIGTERM`/`SIGINT` para finalizar conexiones activas de forma segura antes del cierre del proceso.

---

## Documentación de Endpoints

| Método | Endpoint | Descripción |
| :--- | :--- | :--- |
| `POST` | `/text/process` | Inversión de paréntesis con historial de pasos. |
| `POST` | `/text/transform` | Transformación de Caps, Vocales y Únicas. |
| `POST` | `/text/manipulate` | Alias de `/text/transform`. |

### Ejemplos de Respuesta

**POST `/text/process`**
```json
{
  "result": [
    "(hola (mundo))",
    "(hola odnum)",
    "mundo aloh"
  ]
}
```

---

## Pruebas Rápidas (cURL)

**Procesar Paréntesis:**
```bash
curl -X POST http://localhost:3000/text/process -H "Content-Type: application/json" -d '{"text":"(hola (mundo))"}'
```

**Transformación Completa:**
```bash
curl -X POST http://localhost:3000/text/transform -H "Content-Type: application/json" -d '{"text":"Hola mundo"}'
```