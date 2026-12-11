import { useEffect, useRef, useState } from 'react'

const semMovimento = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

/**
 * Fica true quando o elemento entra na tela. Com `repetir`, volta a false
 * quando ele sai por completo, para a animação tocar de novo a cada visita.
 */
export const useEmVista = <T extends Element>(margem = '0px 0px -12% 0px', repetir = false) => {
  const ref = useRef<T>(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (!('IntersectionObserver' in window) || semMovimento()) {
      setVisivel(true)
      return
    }
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          if (!repetir) observador.disconnect()
        } else if (repetir) {
          setVisivel(false)
        }
      },
      { rootMargin: margem }
    )
    observador.observe(el)
    return () => observador.disconnect()
  }, [margem, repetir])

  return [ref, visivel] as const
}

/**
 * Controla a entrada com foto: aparece ao abrir o convite,
 * mas não quando o link já aponta para uma seção (#local, #confirmar...).
 */
export const useEntrada = () => {
  const [mostrar, setMostrar] = useState(() => !window.location.hash)
  return [mostrar, () => setMostrar(false)] as const
}

/** Parallax: a imagem anda mais devagar que a rolagem. Use dentro de um pai com overflow hidden. */
export const useParallax = <T extends HTMLElement>(fator = 0.18) => {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    const pai = el?.parentElement
    if (!el || !pai || semMovimento()) return

    let quadro = 0
    const atualizar = () => {
      quadro = 0
      const r = pai.getBoundingClientRect()
      const deslocamento = r.top + r.height / 2 - window.innerHeight / 2
      el.style.transform = `translate3d(0, ${(-deslocamento * fator).toFixed(1)}px, 0) scale(1.2)`
    }
    const agendar = () => {
      if (!quadro) quadro = requestAnimationFrame(atualizar)
    }

    atualizar()
    window.addEventListener('scroll', agendar, { passive: true })
    window.addEventListener('resize', agendar)
    return () => {
      window.removeEventListener('scroll', agendar)
      window.removeEventListener('resize', agendar)
      cancelAnimationFrame(quadro)
    }
  }, [fator])

  return ref
}
