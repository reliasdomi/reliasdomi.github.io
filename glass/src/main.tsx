// Vidrio líquido sobre el HTML que ya existe: cada isla pone un GlassLayer como primer hijo
// del elemento (lo que pide la librería) y conserva su contenido tal cual. Sin JS o sin
// WebGL2 el sitio se queda con su CSS de siempre.
import { useEffect, useState, type ReactElement } from 'react'
import { createRoot } from 'react-dom/client'

import { GLASS_CSS, GlassLayer, type GlassOptics } from './components/liquid-glass/glass-layer'

// Noche de huerta: tinte verde casi negro, filo blanco fino, lo de atrás un poco más vivo.
const NOCHE: GlassOptics = {
  tintColor: '#0a100d',
  borderColor: '#ffffff',
  borderAlpha: 0.22,
  borderWidth: 0.9,
  saturation: 1.35,
}

const style = document.createElement('style')
style.dataset.liquidGlass = ''
style.textContent = GLASS_CSS
document.head.append(style)

function mount(host: HTMLElement | null, layer: (host: HTMLElement) => ReactElement) {
  if (!host || host.hasAttribute('data-glass-host')) return
  const html = host.innerHTML
  host.setAttribute('data-glass-host', '')
  host.replaceChildren()
  createRoot(host).render(
    <>
      {layer(host)}
      <span style={{ display: 'contents' }} dangerouslySetInnerHTML={{ __html: html }} />
    </>,
  )
}

// La barra va fija y la página pasa por debajo: solo mientras hay scroll vuelve a tomar
// la foto de lo de atrás en cada cuadro; quieta, el motor se detiene.
function NavGlass() {
  const [moving, setMoving] = useState(false)
  useEffect(() => {
    let t = 0
    const on = () => {
      setMoving(true)
      clearTimeout(t)
      t = window.setTimeout(() => setMoving(false), 180)
    }
    addEventListener('scroll', on, { passive: true })
    return () => removeEventListener('scroll', on)
  }, [])
  return <GlassLayer material="clear" tint={0.5} blur={4} live={moving} swell={false} pull={false} optics={NOCHE} />
}

const $ = (s: string) => document.querySelector<HTMLElement>(s)
const $$ = (s: string) => [...document.querySelectorAll<HTMLElement>(s)]
const wide = matchMedia('(min-width: 821px)').matches

mount($('nav.island'), () => <NavGlass />)

for (const a of $$('.hero .cta a')) {
  const lime = !a.classList.contains('ghost')
  mount(a, () =>
    lime ? (
      <GlassLayer material="tinted" pull={false} />
    ) : (
      <GlassLayer material="clear" tint={0.2} pull={false} optics={{ ...NOCHE, borderAlpha: 0.35 }} />
    ),
  )
}

if (wide) {
  mount($('.hero .hud'), () => (
    <GlassLayer material="clear" tint={0.45} blur={5} swell={false} pull={false} optics={NOCHE} />
  ))
  mount($('.mango .inset'), () => (
    <GlassLayer
      material="clear"
      tint={0.08}
      swell={false}
      pull={false}
      optics={{ ...NOCHE, borderAlpha: 0.4, bendMode: 'bezel', dispersion: 0.8 }}
    />
  ))
}
