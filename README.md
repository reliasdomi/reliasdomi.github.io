<div align="center">

# reliasdomi.com

**Mi portafolio: irrigación, drones e IA.**

[![Visitar el sitio](https://img.shields.io/badge/▶_Visitar_el_sitio-bef264?style=for-the-badge&labelColor=111)](https://reliasdomi.com)

<a href="https://reliasdomi.com"><img src="docs/portada.jpg" alt="Portada del portafolio: Tecnología que entiende el campo" width="860"></a>

</div>

## Cómo está hecho

HTML y CSS a mano, publicado con GitHub Pages. El efecto de vidrio usa WebGL2; si el navegador no lo soporta, queda la versión en CSS. Las imágenes son material real: vuelos de dron, detecciones y capturas de las apps.

| Ruta | Contenido |
|---|---|
| `index.html`, `estilo.css` | el sitio |
| `assets/` | imágenes y el `glass.js` compilado |
| `glass/` | código del vidrio líquido (React, TypeScript, Vite) |
| [`casio-fx991ex/`](https://reliasdomi.com/casio-fx991ex/) | FX Lab, sobre la Casio fx-991EX |

## Desarrollo

```sh
python3 -m http.server 8000                       # ver el sitio en local
cd glass && npm install && npm run build          # recompilar ../assets/glass.js
```

## Créditos

El vidrio usa [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass), de bilalgursen (MIT).

## Autor

Rubén Elías Domínguez, estudiante de Irrigación en la Universidad Autónoma Chapingo.
