import { EASE, ScrollTrigger, gsap, reducedMotion, useGSAP } from '../lib/motion'

// Animaciones de entrada declarativas dentro de `scope`:
//   data-reveal="up"    sube y aparece
//   data-reveal="mask"  cada `.mask > span` emerge desde abajo (titulares por línea)
//   data-reveal="clip"  la imagen aparece con un leve acercamiento
//   data-reveal="fade"  sólo aparece
//   data-delay="0.2"    retraso opcional
// El contenido es visible sin JS; GSAP sólo fija el estado inicial al montarse.
// Sólo se animan transform y opacity (los compone la GPU): animar clip-path o filtros sobre
// imágenes grandes obliga a repintarlas en cada cuadro y vuelve lenta la página.
export default function useReveals(scope, deps = []) {
  useGSAP(
    () => {
      if (reducedMotion()) return
      const q = gsap.utils.selector(scope)
      const at = (el, start = 'top 96%') => ({ trigger: el, start, once: true })
      const delay = (el) => Number(el.dataset.delay || 0)

      q('[data-reveal="up"]').forEach((el) =>
        gsap.from(el, { y: 16, opacity: 0, duration: 0.5, ease: EASE, delay: delay(el), scrollTrigger: at(el) }),
      )
      q('[data-reveal="fade"]').forEach((el) =>
        gsap.from(el, { opacity: 0, duration: 0.4, ease: 'power2.out', delay: delay(el), scrollTrigger: at(el) }),
      )
      q('[data-reveal="mask"]').forEach((el) =>
        gsap.from(el.querySelectorAll('.mask > span'), {
          yPercent: 110,
          duration: 0.6,
          ease: EASE,
          stagger: 0.04,
          delay: delay(el),
          scrollTrigger: at(el, 'top 98%'),
        }),
      )
      q('[data-reveal="clip"]').forEach((el) => {
        const tl = gsap.timeline({ scrollTrigger: at(el), delay: delay(el) })
        tl.from(el, { opacity: 0, y: 16, duration: 0.55, ease: EASE, clearProps: 'transform' })
        const img = el.querySelector('img')
        if (img) {
          // Una transición CSS sobre transform (zoom al pasar el mouse) pelearía con la animación.
          img.style.transition = 'none'
          tl.from(img, { scale: 1.04, duration: 0.6, ease: EASE, clearProps: 'transform,transition' }, 0)
        }
      })
      ScrollTrigger.refresh()
    },
    { scope, dependencies: deps, revertOnUpdate: true },
  )
}
