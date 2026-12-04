function traducirError(error) {
  // paso 1: convertir errores conocidos en mensajes seguros para el usuario.
  const mensaje = String(error && error.message ? error.message : error);
  const estado = mensaje.match(/HTTP (\d+)/);
  // paso 1.1: identificar errores HTTP devueltos por las APIs.
  if (estado) {
    const codigo = Number(estado[1]);
    if (codigo === 401 || codigo === 403) return 'La API key no es válida. Revisa tu archivo .env.';
    if (codigo === 402 || codigo === 429) return 'Superaste el límite gratuito. Espera un momento.';
    if (codigo === 404 || codigo === 410) return 'El modelo o la URL no existen. Revisa tu configuración.';
    if (codigo === 400) return 'El servicio rechazó la petición. Revisa el modelo, la voz o el verso.';
  }
  if (error && error.name === 'TimeoutError') return 'El servicio tardó demasiado en responder.';
  if (error && error.name === 'TypeError') return 'No se pudo conectar. Revisa tu internet o la URL.';
  // paso 2: conservar el mensaje original si no existe una traduccion.
  return mensaje;
}

module.exports = { traducirError };

      
