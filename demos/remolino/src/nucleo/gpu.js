// ¿Hay gráfica de verdad? Sin ella, el navegador dibuja el 3D con el procesador y todo va a tirones: mejor la imagen fija.
// Añade ?gpu a la dirección para forzar el 3D al hacer pruebas.
export function hayGPU() {
  if (new URLSearchParams(location.search).has('gpu')) return true;
  const g = document.createElement('canvas').getContext('webgl2', { failIfMajorPerformanceCaveat: true }); if (!g) return false;
  const d = g.getExtension('WEBGL_debug_renderer_info'), quien = String(g.getParameter(d ? d.UNMASKED_RENDERER_WEBGL : g.RENDERER));
  g.getExtension('WEBGL_lose_context')?.loseContext();
  return !/swiftshader|llvmpipe|softpipe|software|basic render/i.test(quien);
}
