// Owns the WebGL canvas: creates the context and keeps the drawing buffer
// matched to the canvas size. The pixel ratio is capped at 2: a 3x phone
// would paint 2.25 times the pixels for stars the eye cannot tell apart.

const MAX_DPR = 2;
const PHONE_SCALE = 195; // half the short side of a typical phone, CSS px

export function createContext(canvas) {
  const gl = canvas.getContext('webgl', {
    alpha: false,
    antialias: false,
    depth: false,
    stencil: false,
    powerPreference: 'high-performance',
  });
  if (!gl) return null;

  // `scale` is how many CSS pixels one world unit spans on the focus plane:
  // half the short side, so the scene frames the same in portrait and landscape.
  // `zoom` grows the stars a little on big screens, where the same sky is
  // spread over many more pixels; a phone is the reference (1).
  const view = { width: 1, height: 1, dpr: 1, scale: 1, zoom: 1 };
  const fit = () => {
    view.dpr = Math.min(devicePixelRatio || 1, MAX_DPR);
    view.width = canvas.clientWidth || innerWidth;
    view.height = canvas.clientHeight || innerHeight;
    view.scale = Math.min(view.width, view.height) / 2;
    view.zoom = Math.min(1.7, Math.max(1, Math.sqrt(view.scale / PHONE_SCALE)));
    canvas.width = Math.round(view.width * view.dpr);
    canvas.height = Math.round(view.height * view.dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  fit();
  addEventListener('resize', fit);

  // Light adds up, the way starlight does: overlapping glows brighten.
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  return { gl, view };
}
