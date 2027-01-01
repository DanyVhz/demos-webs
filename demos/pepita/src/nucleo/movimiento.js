// Movimiento común: scroll suave y entradas ligadas a atributos.
//   data-mov="lineas"    el texto sube línea a línea
//   data-mov="abre"      la imagen se descubre de abajo arriba
//   data-mov="paralaje"  se desplaza con el scroll (data-fuerza="12")
// Con "reducir movimiento" activado no se carga nada de esto.
export const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
export let gsap, ScrollTrigger, SplitText, lenis;

const raiz = document.documentElement;
export const listo = (async () => {
  if (calma) { raiz.classList.remove('mueve'); return null; }
  try {
    const [g, st, sp, l] = await Promise.all([import('gsap'), import('gsap/ScrollTrigger'), import('gsap/SplitText'), import('lenis')]);
    gsap = g.gsap; ScrollTrigger = st.ScrollTrigger; SplitText = sp.SplitText;
    gsap.registerPlugin(ScrollTrigger, SplitText);
    await document.fonts.ready;
    lenis = new l.default({ anchors: true, autoRaf: false, lerp: 0.12 });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000)); // un solo bucle para todo
    gsap.ticker.lagSmoothing(0);
    entradas();
    return { gsap, ScrollTrigger, SplitText, lenis };
  } catch (e) { console.warn('Sin movimiento:', e); return null; } finally { raiz.classList.remove('mueve'); }
})();

function entradas() {
  for (const el of document.querySelectorAll('[data-mov]')) {
    const visto = el.getBoundingClientRect().top < innerHeight * 0.95 && !el.hasAttribute('data-inicio');
    const trigger = { trigger: el, start: 'top 86%', once: true };
    if (el.dataset.mov === 'paralaje') {
      const f = Number(el.dataset.fuerza || 10);
      gsap.fromTo(el, { yPercent: -f }, { yPercent: f, ease: 'none', scrollTrigger: { trigger: el.parentElement, scrub: true } });
    } else if (visto) { /* ya está en pantalla: no se esconde lo que alguien está leyendo */
    } else if (el.dataset.mov === 'lineas') {
      SplitText.create(el, { type: 'lines', mask: 'lines', autoSplit: true, aria: 'none', onSplit: (s) => gsap.from(s.lines, { yPercent: 105, duration: 0.9, stagger: 0.07, ease: 'expo.out', scrollTrigger: trigger }) });
    } else if (el.dataset.mov === 'abre') {
      gsap.from(el, { clipPath: 'inset(100% 0% 0% 0%)', duration: 1.1, ease: 'expo.inOut', scrollTrigger: trigger, clearProps: 'clipPath' });
    }
  }
}
