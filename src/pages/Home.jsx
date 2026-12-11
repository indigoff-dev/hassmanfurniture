import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { CATEGORIES, FEATURED_PRODUCT, FRAMES, HOME_IMAGES, UPHOLSTERIES, findCategory, pad } from '../data/catalog'
import { useCatalog } from '../context/catalog'
import { useLang } from '../context/lang'
import { useQuote } from '../context/quote'
import ProductCard from '../components/ProductCard'
import Lines from '../components/Lines'
import { rich } from '../lib/rich'
import useReveals from '../hooks/useReveals'
import { EASE, gsap, introDone, reducedMotion, useGSAP } from '../lib/motion'
import './Home.css'

const SECTOR_IMAGES = ['oficina', 'lounge', 'sofas', 'juntas']

export default function Home() {
  const { t, lang, label } = useLang()
  const { open: openQuote } = useQuote()
  const { featured } = useCatalog()
  const root = useRef(null)

  useReveals(root, [lang, featured.length])
  useHero(root)
  useManifesto(root, [lang])
  const { barRef, ...coll } = useCollectionsScroll(root)

  const heroFallback = (e) => {
    if (e.currentTarget.src !== HOME_IMAGES.heroFallback) e.currentTarget.src = HOME_IMAGES.heroFallback
  }

  // Palabras del manifiesto; las frases entre *asteriscos* (los cuatro valores) van resaltadas.
  const manifesto = [t.statement, t.statement_body]
    .filter(Boolean)
    .join(' ')
    .split(/(\*[^*]+\*)/)
    .flatMap((part) => {
      const em = part.startsWith('*')
      return (em ? part.slice(1, -1) : part).split(' ').filter(Boolean).map((w) => ({ w, em }))
    })

  return (
    <div ref={root}>
      {/* — 1. Hero — */}
      <section className="hero dark">
        <div className="hero__media">
          <img className="hero__img" src={HOME_IMAGES.hero} onError={heroFallback} alt={t.hero_alt} fetchPriority="high" />
        </div>
        <span className="hero__shade" />
        <div className="hero__inner">
          <p className="caps kicker hero__kicker">{t.hero_kicker}</p>
          <h1 className="t-mega hero__title">
            <span className="mask">
              <span>{t.hero_l1}</span>
            </span>
            <span className="mask">
              <span className="hero__indent">{rich(t.hero_l2)}</span>
            </span>
          </h1>
          <div className="hero__foot">
            <p className="hero__body">{t.hero_body}</p>
            <Link to="/colecciones" className="link hero__cta">
              {t.hero_cta} <span className="arrow" />
            </Link>
          </div>
        </div>
        <div className="hero__scroll caps" aria-hidden="true">
          <span>{t.scroll}</span>
          <i />
        </div>
      </section>

      {/* — 2. Manifiesto — */}
      <section id="estudio" className="manifesto wrap">
        <p className="caps kicker muted manifesto__kicker" data-reveal="fade">
          {t.house}
        </p>
        <p className="manifesto__text">
          {manifesto.map(({ w, em }, i) => (
            <span key={i} className={`manifesto__word ${em ? 'is-em' : ''}`}>
              {w}{' '}
            </span>
          ))}
        </p>
        <ol className="manifesto__pillars">
          {t.pillars.map(([title, desc], i) => (
            <li key={title} className="pillar" data-reveal="up" data-delay={i * 0.06}>
              <span className="numeral pillar__num">{pad(i + 1)}</span>
              <h3 className="pillar__title">{title}</h3>
              <p className="pillar__desc">{desc}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* — 3. Colecciones en desplazamiento horizontal — */}
      <section className="hs" aria-roledescription="carousel" aria-label={t.coll_title}>
        <div className="hs__pin">
          <div className="hs__track" tabIndex={-1}>
            <div className="hs__intro">
              <p className="caps kicker muted">{t.coll_kicker}</p>
              <Lines className="t-display" lines={[t.coll_l1, rich(t.coll_l2)]} />
              <div className="hs__meta">
                <span className="numeral hs__count">{pad(CATEGORIES.length)}</span>
                <Link to="/colecciones" className="link">
                  {t.view_all} <span className="arrow" />
                </Link>
              </div>
            </div>
            {CATEGORIES.map((c, i) => (
              <Link key={c.id} to={`/colecciones/${c.id}`} className="hs__card" data-cursor={t.drag}>
                <div className="ph hs__img">
                  <img src={c.img} alt="" loading="lazy" />
                </div>
                <div className="hs__cap">
                  <span className="numeral">{pad(i + 1)}</span>
                  <span className="hs__name">{label(c)}</span>
                  <span className="caps muted hs__sub">{label(c.sub)}</span>
                </div>
              </Link>
            ))}
          </div>

          <div className="hs__controls">
            <span className="numeral hs__index" aria-live="polite">
              {pad(Math.max(coll.index, 0) + 1)} <i>/ {pad(CATEGORIES.length)}</i>
            </span>
            <span className="hs__progress" aria-hidden="true">
              <span ref={barRef} />
            </span>
            <div className="hs__arrows">
              <button type="button" className="hs__arrow" aria-label={t.prev_coll} onClick={() => coll.go(-1)} disabled={coll.atStart}>
                <span className="arrow arrow--left" />
              </button>
              <button type="button" className="hs__arrow" aria-label={t.next_coll} onClick={() => coll.go(1)} disabled={coll.atEnd}>
                <span className="arrow" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* — 4. Pieza insignia — */}
      <section className="feature wrap section">
        <div className="feature__media">
          <div className="ph feature__main" data-reveal="clip">
            <img src={HOME_IMAGES.heroTile} alt="Tad" loading="lazy" />
          </div>
          <div className="ph feature__inset" data-reveal="clip" data-delay="0.3">
            <img src={findCategory('oficina').img} alt="" loading="lazy" />
          </div>
        </div>
        <div className="feature__copy">
          <p className="caps kicker muted" data-reveal="fade">
            {t.tad_kicker}
          </p>
          <Lines className="t-display" lines={['Tad', rich(t.tad_l2)]} />
          <p className="t-lead" data-reveal="up">
            {t.tad_body}
          </p>
          <dl className="feature__facts" data-reveal="up" data-delay="0.1">
            <div>
              <dt className="numeral">{pad(FRAMES.length)}</dt>
              <dd className="caps muted">{t.frames_label}</dd>
            </div>
            <div>
              <dt className="numeral">{pad(UPHOLSTERIES.length)}</dt>
              <dd className="caps muted">{t.uphs_label}</dd>
            </div>
            <div>
              <dt className="numeral">∞</dt>
              <dd className="caps muted">{t.made_to_order}</dd>
            </div>
          </dl>
          <Link to={`/producto/${FEATURED_PRODUCT}`} className="link" data-reveal="up" data-delay="0.2">
            {t.tad_cta} <span className="arrow" />
          </Link>
        </div>
      </section>

      {/* — 5. La selección — */}
      <section className="selection wrap section">
        <header className="row-head">
          <div>
            <p className="caps kicker muted" data-reveal="fade">
              {t.sel_kicker}
            </p>
            <Lines className="t-title" lines={[t.sel_l1, rich(t.sel_l2)]} />
          </div>
          <Link to="/colecciones/oficina" className="link" data-reveal="fade">
            {t.view_all} <span className="arrow" />
          </Link>
        </header>
        <div className="grid-products">
          {featured.map((p, i) => (
            <div key={p.id} data-reveal="up" data-delay={(i % 4) * 0.1}>
              <ProductCard product={p} index={i} />
            </div>
          ))}
        </div>
      </section>

      {/* — 6. Materia — */}
      <section className="matter dark">
        <div className="matter__copy">
          <p className="caps kicker muted" data-reveal="fade">
            {t.mat_kicker}
          </p>
          <Lines className="t-title" lines={[t.mat_l1, rich(t.mat_l2)]} />
          <p className="t-lead" data-reveal="up">
            {t.mat_body}
          </p>
          <div className="matter__lists" data-reveal="up" data-delay="0.1">
            <div>
              <p className="caps muted">{t.frames_label}</p>
              <ul className="matter__swatches">
                {FRAMES.map((f) => (
                  <li key={f.id}>
                    <span style={{ background: f.color }} />
                    {label(f)}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="caps muted">{t.uphs_label}</p>
              <ul className="matter__words">
                {UPHOLSTERIES.map((u) => (
                  <li key={u.id}>{label(u)}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
        <div className="ph matter__img" data-reveal="clip">
          <img src={findCategory('lounge').img} alt="" loading="lazy" />
        </div>
      </section>

      {/* — 7. Proyectos — */}
      <Sectors />

      {/* — 8. Cita privada — */}
      <section className="visit dark">
        <div className="visit__bg">
          <img src={findCategory('juntas').img} alt="" loading="lazy" />
        </div>
        <span className="visit__shade" />
        <div className="visit__inner">
          <p className="caps kicker" data-reveal="fade">
            {t.visit_kicker}
          </p>
          <Lines className="t-display" lines={[t.visit_l1, rich(t.visit_l2)]} />
          <p className="t-lead" data-reveal="up">
            {t.visit_body}
          </p>
          <div className="visit__actions" data-reveal="up" data-delay="0.1">
            <button type="button" className="btn btn--light" onClick={openQuote}>
              {t.visit_cta}
            </button>
            <button type="button" className="btn btn--outline-light" onClick={openQuote}>
              {t.catalogue_cta}
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}

// Lista de sectores con una imagen que sigue al cursor.
// Proyectos: lista de sectores a la izquierda y, en escritorio, un panel fijo a la derecha que
// muestra la imagen del sector activo (el primero por defecto; cambia al pasar el mouse o con el foco).
function Sectors() {
  const { t } = useLang()
  const [active, setActive] = useState(0)

  return (
    <section id="proyectos" className="sectors wrap section">
      <header className="row-head">
        <div>
          <p className="caps kicker muted" data-reveal="fade">
            {t.sectors_kicker}
          </p>
          <Lines className="t-title" lines={[t.sectors_title]} />
        </div>
      </header>
      <div className="sectors__body">
        <ol className="sectors__list">
          {t.sectors.map(([title, desc], i) => (
            <li
              key={title}
              className={`sector ${active === i ? 'is-active' : ''}`}
              onPointerEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              tabIndex={0}
              data-reveal="up"
            >
              <span className="numeral sector__num">{pad(i + 1)}</span>
              <h3 className="sector__name">{title}</h3>
              <p className="sector__desc">{desc}</p>
            </li>
          ))}
        </ol>
        <figure className="sectors__media" aria-hidden="true">
          <div className="sectors__frame ph">
            {SECTOR_IMAGES.map((id, i) => (
              <img key={id} src={findCategory(id).img} alt="" className={active === i ? 'is-active' : ''} loading="lazy" />
            ))}
          </div>
          <figcaption className="caps sectors__cap">
            <span className="numeral">{pad(active + 1)}</span>
            <span>{t.sectors[active][0]}</span>
          </figcaption>
        </figure>
      </div>
    </section>
  )
}

// Entrada del hero (después de la intro). Sin parallax ligado al scroll: lo hacía pesado.
function useHero(root) {
  useGSAP(
    () => {
      if (reducedMotion()) return
      const tl = gsap.timeline({ paused: true, defaults: { ease: EASE } })
      tl.fromTo('.hero__img', { scale: 1.05 }, { scale: 1, duration: 1.2, ease: 'power3.out', clearProps: 'transform' })
        .from('.hero__title .mask > span', { yPercent: 110, duration: 0.8, stagger: 0.06 }, 0)
        .from('.hero__kicker, .hero__body, .hero__cta, .hero__scroll', { opacity: 0, y: 12, duration: 0.6, stagger: 0.05 }, 0.25)
      introDone.then(() => tl.play())
    },
    { scope: root },
  )
}

// El manifiesto aparece palabra por palabra una sola vez (antes se iluminaba ligado al scroll).
function useManifesto(root, deps) {
  useGSAP(
    () => {
      if (reducedMotion()) return
      gsap.from('.manifesto__word', {
        opacity: 0.15,
        duration: 0.6,
        stagger: 0.02,
        ease: 'power1.out',
        scrollTrigger: { trigger: '.manifesto__text', start: 'top 85%', once: true },
      })
    },
    { scope: root, dependencies: deps, revertOnUpdate: true },
  )
}

// Posiciones horizontales (px) en las que cada tarjeta queda alineada al margen izquierdo del carril.
function getStops(track) {
  const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0
  const max = Math.max(0, track.scrollWidth - track.clientWidth)
  const cards = [...track.querySelectorAll('.hs__card')]
  return { max, list: [0, ...cards.map((c) => Math.min(c.offsetLeft - pad, max))] }
}

// Traduce un desplazamiento (px) a índice de tarjeta (−1 = intro) y progreso 0–1.
function measure({ list, max }, x) {
  let i = 0
  list.forEach((v, n) => {
    if (x >= v - 8) i = n
  })
  return { index: i - 1, progress: max ? Math.min(1, Math.max(0, x / max)) : 0 }
}

// Colecciones: un carril horizontal con scroll nativo y scroll-snap (antes, en escritorio, la sección
// se fijaba y el carril avanzaba con el scroll vertical, lo que hacía pesada la página).
// Las flechas (botones y teclado) saltan de tarjeta en tarjeta.
function useCollectionsScroll(root) {
  const goRef = useRef(null)
  const updateRef = useRef(null)
  const pending = useRef({ x: 0, until: 0 })
  const bar = useRef(null)
  const barRef = useCallback((el) => {
    bar.current = el
  }, [])
  // Sólo la tarjeta activa y los extremos pasan por React (cambian pocas veces); la barra de
  // progreso se mueve directo en el DOM para no volver a renderizar la portada en cada evento.
  const [state, setState] = useState({ index: -1, atStart: true, atEnd: false })
  const update = ({ index, progress }) => {
    if (bar.current) bar.current.style.transform = `scaleX(${progress})`
    const atStart = progress <= 0.001
    const atEnd = progress >= 0.999
    setState((s) => (s.index === index && s.atStart === atStart && s.atEnd === atEnd ? s : { index, atStart, atEnd }))
  }

  const go = (dir) => {
    const track = root.current?.querySelector('.hs__track')
    if (!track) return
    const { list, max } = getStops(track)
    if (!max) return
    // Si aún se está animando un salto anterior, se parte de su destino para no perder clics.
    const now = performance.now()
    const current = now < pending.current.until ? pending.current.x : track.scrollLeft
    // Siguiente parada a la derecha o a la izquierda de la posición actual.
    const target = dir > 0 ? (list.find((v) => v > current + 8) ?? max) : ([...list].reverse().find((v) => v < current - 8) ?? 0)
    pending.current = { x: target, until: now + 700 }
    if (reducedMotion()) track.scrollLeft = target
    else {
      // El scroll suave nativo se cancela con scroll-snap; se anima con GSAP y el snap se suspende.
      track.style.scrollSnapType = 'none'
      gsap.to(track, {
        scrollLeft: target,
        duration: 0.6,
        ease: 'power3.out',
        overwrite: true,
        onComplete: () => (track.style.scrollSnapType = ''),
      })
    }
  }

  useEffect(() => {
    goRef.current = go
    updateRef.current = update
  })

  useEffect(() => {
    const section = root.current?.querySelector('.hs')
    const track = section?.querySelector('.hs__track')
    if (!track) return
    // Se mide en cada evento: las tarjetas cambian de posición al cargar sus imágenes, y leer
    // offsetLeft es barato porque mover la barra (transform) no invalida el layout.
    const onScroll = () => updateRef.current(measure(getStops(track), track.scrollLeft))
    // Flechas del teclado mientras el carrusel está en pantalla.
    let visible = false
    const io = new IntersectionObserver(([e]) => (visible = e.intersectionRatio > 0.6), { threshold: [0, 0.6, 1] })
    io.observe(section.querySelector('.hs__pin'))
    const onKey = (e) => {
      if (!visible || (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft')) return
      if (e.target.closest?.('input, textarea, select, [contenteditable]')) return
      e.preventDefault()
      goRef.current?.(e.key === 'ArrowRight' ? 1 : -1)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      io.disconnect()
      track.removeEventListener('scroll', onScroll)
      window.removeEventListener('keydown', onKey)
    }
  }, [root])

  return { ...state, go, barRef }
}
