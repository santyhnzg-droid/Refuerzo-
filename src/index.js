const fs = require('fs');
const path = require('path');
const { crearMundo, guardarMundo, leerMundo } = require('./mundo');
const { escribirVerso } = require('./verso');
const { generarVoz } = require('./voz');
const { traducirError } = require('./errores');

async function main() {
  try {
    // paso 0: iniciar el flujo completo del programa.
    // paso 1: crear y guardar el mundo desde los argumentos.
    if (typeof process.loadEnvFile === 'function' && fs.existsSync(path.join(__dirname, '..', '.env'))) process.loadEnvFile();
    const mundo = crearMundo(process.argv.slice(2));
    const rutaMundo = guardarMundo(mundo);
    console.log(`Paso 1: mundo guardado en data/mundo_${mundo.id}.json`);
    // paso 2: releer el JSON y reutilizar el verso si ya existe.
    const mundoLeido = leerMundo(rutaMundo);
    const carpetaVersos = path.join(__dirname, '..', 'versos');
    if (!fs.existsSync(carpetaVersos)) fs.mkdirSync(carpetaVersos, { recursive: true });
    const rutaVerso = path.join(carpetaVersos, `mundo_${mundo.id}.txt`);
    let verso;
    if (fs.existsSync(rutaVerso)) {
      // paso 2.1: reutilizar el verso y evitar otra llamada a la API.
      verso = fs.readFileSync(rutaVerso, 'utf-8');
      console.log('Paso 2: el verso ya existía, no se llamó al modelo de texto.');
    } else {
      verso = await escribirVerso(mundoLeido);
      fs.writeFileSync(rutaVerso, verso);
      console.log(`Paso 2: verso guardado en versos/mundo_${mundo.id}.txt`);
    }
    // paso 3: generar y guardar el audio solo si aún no existe.
    const carpetaAudios = path.join(__dirname, '..', 'audios');
    if (!fs.existsSync(carpetaAudios)) fs.mkdirSync(carpetaAudios, { recursive: true });
    const rutaAudio = path.join(carpetaAudios, `mundo_${mundo.id}.wav`);
    if (fs.existsSync(rutaAudio)) {
      // paso 3.1: reutilizar el audio que ya fue generado.
      console.log('Paso 3: el audio ya existía, no se llamó al modelo de voz.');
    } else {
      const audio = await generarVoz(verso);
      fs.writeFileSync(rutaAudio, audio);
      console.log(`Paso 3: audio guardado en audios/mundo_${mundo.id}.wav`);
    }
    console.log('Listo. Escucha la carpeta audios/');
  } catch (error) {
    console.error(traducirError(error));
    process.exitCode = 1;
  }
}

main();
