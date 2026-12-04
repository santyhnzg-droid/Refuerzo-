async function generarVoz(verso) {
  // paso 1: leer la configuración de voz ya cargada por el programa principal.
  const apiKey = process.env.VOZ_API_KEY;
  const url = process.env.VOZ_URL;
  const model = process.env.VOZ_MODELO;
  const voice = process.env.VOZ_NOMBRE;

  // paso 2: comprobar la configuración antes de llamar al servicio.
  if (!apiKey || apiKey === 'pega_aqui_tu_clave' || !url || !model || !voice) {
    throw new Error('Falta configurar VOZ_API_KEY, VOZ_URL, VOZ_MODELO o VOZ_NOMBRE en .env.');
  }
  // paso 2.1: preparar la solicitud con el verso y el formato de salida.
  // paso 2: enviar el texto usando un cuerpo sencillo y configurable.
  const respuesta = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${apiKey}` },
    body: JSON.stringify({ model, voice, input: verso, response_format: 'wav' }),
    signal: AbortSignal.timeout(60000)
  });
  if (!respuesta.ok) throw new Error(`HTTP ${respuesta.status}`);
  // paso 3: aceptar WAV binario o JSON con audio en base64.
  const tipo = respuesta.headers.get('content-type') || '';
  let bytes;
  if (tipo.includes('application/json')) {
    const datos = await respuesta.json();
    bytes = Buffer.from(datos.audio || datos.audio_base64 || '', 'base64');
  } else {
    bytes = Buffer.from(await respuesta.arrayBuffer());
  }
  // paso 3.1: comprobar que la respuesta pueda guardarse como archivo WAV.
  if (!bytes.length || bytes.toString('ascii', 0, 4) !== 'RIFF') throw new Error('La respuesta de voz no es un WAV válido.');
  return bytes;
}

module.exports = { generarVoz };
