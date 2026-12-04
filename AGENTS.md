# Reglas del proyecto versos-ia

Programa de consola en Node.js para principiantes del SENA. Nivel: básico.

## Permitido
- JavaScript básico, `process.argv`, `parseInt`, template literals.
- CommonJS (`require` / `module.exports`).
- Módulos nativos `fs` (versiones síncronas) y `path`.
- `object-hash`, `async` / `await`, `try` / `catch`, `process.loadEnvFile`.
- `fetch` nativo de Node, `AbortSignal.timeout` y `Buffer.from`.

## Prohibido
`axios`, `node-fetch`, SDKs de proveedores, `dotenv`, `readline`, `commander`,
`yargs`, librerías de audio, Express, TypeScript, bases de datos, `fs.promises` y
promesas con `.then` encadenado.

## Estilo y seguridad
- Código simple, legible, con comentarios numerados en español.
- Mensajes al usuario en español y rutas construidas con `path.join`.
- Las claves se leen de `.env`; nunca se imprimen ni se incluyen en errores.
- No leer ni mostrar `.env`; solo `.env.example`.
- No ejecutar el programa contra APIs reales automáticamente.
