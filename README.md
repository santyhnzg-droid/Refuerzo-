# versos-ia

Programa de consola en Node.js que construye un mundo imaginario, genera un verso y solicita un audio WAV.

## Configuración

1. Ejecuta `npm install`.
2. Copia `.env.example` como `.env`.
3. Completa las claves en `.env`. Nunca compartas ese archivo.

La configuración de ejemplo usa endpoints compatibles con OpenAI. `VERSO_IDIOMA` puede ser `español` o `English`.

## Uso

En Windows, si PowerShell bloquea `npm.ps1`, usa `npm.cmd`:

```powershell
npm.cmd start -- "una situación" "un mundo" "alegría" "miedo" "esperanza"
```

El programa crea:

- `data/mundo_<id>.json`: datos del mundo.
- `versos/mundo_<id>.txt`: verso generado.
- `audios/mundo_<id>.wav`: audio generado.

Si el verso o el audio ya existen, se reutilizan para ahorrar llamadas y cuota.

## Servicios configurados

- Texto: endpoint compatible con chat en `TEXTO_URL`.
- Voz: endpoint compatible con audio en `VOZ_URL`.

Los cuerpos enviados están implementados en `src/verso.js` y `src/voz.js`. El servicio de voz debe devolver un WAV válido, identificado por la cabecera `RIFF`.

## Verificaciones locales

Antes de usar las APIs, puedes probar la validación con:

```powershell
node src/index.js
```

Debe mostrar el uso correcto y terminar con código de error. La primera ejecución válida puede consumir cuota; la segunda ejecución del mismo mundo debe reutilizar los archivos.

## Experimento .gitignore

`.env`, `data/`, `versos/` y `audios/` están excluidos para evitar publicar claves y archivos generados.

## Preguntas de reflexión

Completa esta sección con tus respuestas sobre el hash, la lectura del JSON, el encabezado `RIFF` y el guardado binario del audio.
