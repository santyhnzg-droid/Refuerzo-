async function escribirVerso(mundo) {
  // paso 1: cargar la configuración sin mostrar secretos.
  const fs = require('fs');
  const path = require('path');
  if (typeof process.loadEnvFile === 'function' && fs.existsSync(path.join(__dirname, '..', '.env'))) process.loadEnvFile();
  const apiKey = process.env.TEXTO_API_KEY;
  const url = process.env.TEXTO_URL;
  const model = process.env.TEXTO_MODELO;
  const idioma = process.env.VERSO_IDIOMA || 'español';

  // paso 2: comprobar la configuración antes de llamar al servicio.
  if (!apiKey || apiKey === 'pega_aqui_tu_clave' || !url || !model) {
    throw new Error('Falta configurar TEXTO_API_KEY, TEXTO_URL o TEXTO_MODELO en .env.');
  }
  // paso 2.1: preparar la instruccion que recibira el modelo.

  // paso 2: pedir un verso breve en formato compatible con APIs de chat.
  const sistema = `Escribe un poema de 2 a 4 líneas en ${idioma}, de máximo 180 caracteres. Evoca la situación y el mundo con imágenes y sugiere los tres sentimientos. Responde solo con el poema, sin título, markdown, comillas, corchetes, emojis ni notas.`;
  const respuesta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, messages: [{ role: 'system', content: sistema }, { role: 'user', content: JSON.stringify(mundo) }] }),
    signal: AbortSignal.timeout(30000)
  });
  // paso 3: revisar el estado antes de interpretar la respuesta.
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  const datos = await respuesta.json();
  // paso 3.1: extraer solamente el texto generado por el modelo.
  let verso = datos.choices && datos.choices[0] && datos.choices[0].message && datos.choices[0].message.content;
  if (!verso || verso.trim() === '') throw new Error('La API no devolvió un verso.');
  verso = verso.trim();
  if (verso.length > 200) {
    const corte = verso.lastIndexOf('\n', 200);
    verso = corte > 0 ? verso.slice(0, corte) : verso.slice(0, 200);
    console.log('El verso superaba 200 caracteres y fue recortado.');
  }
  return verso;
}

module.exports = { escribirVerso };
