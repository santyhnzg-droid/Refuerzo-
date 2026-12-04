const fs = require('fs');
const path = require('path');
const objectHash = require('object-hash');

function crearMundo(args) {
  // paso 1: validar cantidad y contenido de los argumentos.
  if (args.length !== 5 || args.some((argumento) => argumento.trim() === '')) {
    throw new Error('Uso: npm start -- "situación" "mundo" "sentimiento 1" "sentimiento 2" "sentimiento 3".');
  }
  const sentimientos = args.slice(2);
  const normalizados = sentimientos.map((sentimiento) => sentimiento.trim().toLowerCase());
  if (new Set(normalizados).size !== 3) {
    throw new Error('Los tres sentimientos deben ser distintos, sin importar mayúsculas.');
  }

  // paso 2: construir los datos que identifican el mundo.
  const datos = {
    situacion: args[0].trim(),
    mundo: args[1].trim(),
    sentimientos: sentimientos.map((sentimiento) => sentimiento.trim())
  };
  // paso 2.1: conservar los datos limpios antes de crear el identificador.
  // paso 3: crear un id estable que no dependa de la fecha.
  const id = objectHash(datos).slice(0, 8);
  return { id, ...datos, creadoEn: new Date().toISOString() };
}

function guardarMundo(mundo) {
  // paso 4: crear data y guardar el objeto como JSON legible.
  const carpeta = path.join(__dirname, '..', 'data');
  if (!fs.existsSync(carpeta)) fs.mkdirSync(carpeta, { recursive: true });
  const ruta = path.join(carpeta, `mundo_${mundo.id}.json`);
  fs.writeFileSync(ruta, JSON.stringify(mundo, null, 2));
  return ruta;
}

function leerMundo(ruta) {
  // paso 5: leer y convertir el JSON guardado.
  // paso 5.1: devolver el contenido para usarlo en la siguiente etapa.
  return JSON.parse(fs.readFileSync(ruta, 'utf-8'));
}

module.exports = { crearMundo, guardarMundo, leerMundo };
