import { useRef, useState } from 'react'
import { finishIntro, gsap, reducedMotion, useGSAP } from '../lib/motion'
import Logo from './Logo'
import './Intro.css'

const KEY = 'hassman-intro'

function seen() {
  try {
    return sessionStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

// Cortina de entrada: el logotipo sube desde una máscara, una línea se traza y el telón sube.
// Una vez por sesión; se omite con movimiento reducido.
export default function Intro() {
  const [show] = useState(() => !seen() && !reducedMotion())
  const [done, setDone] = useState(false)
  const root = useRef(null)

  useGSAP(
    () => {
      if (!show) {
        finishIntro()
        return
      }
      document.documentElement.style.overflow = 'hidden'
      const end = () => {
        try {
          sessionStorage.setItem(KEY, '1')
        } catch {
          // sin almacenamiento: se mostrará otra vez
        }
        document.documentElement.style.overflow = ''
        setDone(true)
      }
      const tl = gsap.timeline({ onComplete: end })
      tl.from('.intro__logo', { yPercent: 115, duration: 0.8, ease: 'expo.out' })
        .from('.intro__tag', { opacity: 0, y: 8, duration: 0.5, ease: 'power2.out' }, '-=0.4')
        .from('.intro__line', { scaleX: 0, duration: 0.6, ease: 'expo.inOut' }, '-=0.5')
        .to('.intro__brand, .intro__tag, .intro__line', { opacity: 0, duration: 0.3, ease: 'power2.in' }, '+=0.15')
        .to(root.current, { yPercent: -100, duration: 0.7, ease: 'expo.inOut' }, '-=0.05')
        .add(finishIntro, '-=0.45')
    },
    { scope: root },
  )

  if (!show || done) return null

  return (
    <div className="intro" ref={root} aria-hidden="true">
      <div className="intro__brand">
        <Logo className="intro__logo" />
      </div>
      <span className="intro__line" />
      <span className="intro__tag">Furniture</span>
    </div>
  )
}
