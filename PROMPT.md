# Parte 7 — Cómo construí el programa

## A. Declaración

Usé IA: sí.

## B. Herramienta y modelo

Usé ChatGPT, modelo GPT-5.

## C. Prompt inicial completo

Quiero que actúes como un desarrollador de software senior. Quiero que crees un archivo Markdown para trabajar el refuerzo que te he compartido. Lee y revisa todo el refuerzo, crea el archivo README.md basado en su contenido, valida la información y organiza el trabajo para desarrollarlo correctamente.

## D. Prompts siguientes

### Prompt 1

Lee el plan de trabajo que te dejé en el README.md y ve paso a paso.

**Respuesta de la IA:** La IA explicó que el programa debía recibir una situación, un mundo y tres sentimientos; guardar el mundo como JSON; generar un verso mediante una API de texto; guardarlo en `.txt`; enviar el verso a una API de voz y guardar un archivo WAV. También explicó que los archivos existentes debían reutilizarse para evitar llamadas innecesarias.

**Qué hice con esa respuesta:** Organicé el programa en `src/index.js`, `src/mundo.js`, `src/verso.js` y `src/voz.js`. Apliqué la validación de argumentos, `object-hash`, la lectura y escritura de archivos y la reutilización del verso y del audio.

### Prompt 2

¿Qué tengo que poner en PROMPT.md según el README y la guía del refuerzo?

**Respuesta de la IA:** La IA explicó que PROMPT.md debía declarar el uso de IA, indicar la herramienta y el modelo, copiar el prompt inicial, registrar al menos tres prompts posteriores, describir cambios personales, explicar una línea de código y documentar un error con su solución.

**Qué hice con esa respuesta:** Creé este documento y organicé la información en las secciones A a G. Dejé las instrucciones de evidencias separadas para no incluir claves ni archivos generados.

### Prompt 3

Explícame mejor la línea `const id = objectHash(datos).slice(0, 8);`, el recorte del verso y la validación de los cinco argumentos, y agrega la explicación a PROMPT.md.

**Respuesta de la IA:** La IA explicó que `objectHash(datos)` crea una huella a partir del objeto y que `slice(0, 8)` conserva ocho caracteres para formar un ID corto. También explicó que el verso se recorta en un salto de línea cercano al límite de 200 caracteres y que `args.length`, `some()` y `trim()` validan los cinco datos.

**Qué hice con esa respuesta:** Agregué las explicaciones en primera persona y relacioné cada bloque con su uso real dentro del programa.

## E. Cambios que hice personalmente

1. Separé el programa en módulos para que cada archivo tuviera una responsabilidad clara.
2. Agregué la validación de cinco argumentos y comprobé que los sentimientos fueran diferentes.
3. Configuré `.env` para leer las claves sin escribirlas en el código.
4. Agregué el recorte del verso a 200 caracteres.
5. Agregué la reutilización de versos y audios para ahorrar llamadas a las APIs.
6. Agregué `.gitignore`, `.env.example` y `evidencias/` para mejorar la publicación y la seguridad.

## F. Línea que no entendía al principio

```js
const id = objectHash(datos).slice(0, 8);
```

Al principio no entendía qué hacía `objectHash(datos)`. La IA me explicó que esta función toma el objeto `datos` y calcula una huella a partir de su contenido. Después, `.slice(0, 8)` conserva los primeros ocho caracteres. Así obtengo un ID corto para nombrar los archivos del mundo. El ID depende de los datos recibidos y no de la fecha, por eso el mismo mundo puede reutilizar sus archivos.

## Bloque para limitar el verso

```js
if (verso.length > 200) {
  const corte = verso.lastIndexOf('\n', 200);
  verso = corte > 0 ? verso.slice(0, corte) : verso.slice(0, 200);
  console.log('El verso superaba 200 caracteres y fue recortado.');
}
return verso;
```

La IA me ayudó a entenderlo línea por línea. `verso.length > 200` verifica si se superó el límite. `lastIndexOf('\n', 200)` busca el último salto de línea hasta la posición 200, para no cortar una línea a la mitad. La expresión ternaria decide entre cortar en ese salto o cortar exactamente en el carácter 200. Finalmente, el mensaje informa el recorte y `return verso` devuelve el texto corregido.

## Validación de los argumentos

```js
if (args.length !== 5 || args.some((argumento) => argumento.trim() === ''))
```

`args.length !== 5` comprueba que se reciban exactamente cinco argumentos. `some()` revisa cada argumento y detecta si alguno está vacío. `trim()` quita espacios al principio y al final, por lo que también detecta argumentos que solo contienen espacios. Los cinco argumentos son la situación, el mundo y los tres sentimientos.

## Configuración de `.env`

Configuré `.env` para mantener las claves fuera del código fuente. El programa usa `TEXTO_API_KEY`, `TEXTO_URL` y `TEXTO_MODELO` para generar el verso, y `VOZ_API_KEY`, `VOZ_URL`, `VOZ_MODELO` y `VOZ_NOMBRE` para generar el audio. `VERSO_IDIOMA` define el idioma del verso. No incluí claves reales en este archivo; `.env` está excluido por `.gitignore` y `.env.example` solo contiene la estructura de configuración.

## G. Error y solución

Durante la primera ejecución de `npm publish --dry-run` apareció este error:

```text
EPERM: operation not permitted, open 'C:\\Users\\santy\\AppData\\Local\\npm-cache\\_cacache\\tmp\\...'
```

La solución fue repetir el comando con permisos autorizados. El comando es un
simulacro y no publica el paquete; después funcionó correctamente y mostró que
solo se incluirían los archivos necesarios del proyecto.

**Mensaje del error:** `EPERM: operation not permitted` al escribir en el caché temporal de npm.

**Solución:** Ejecuté nuevamente `npm publish --dry-run` con permisos autorizados.
