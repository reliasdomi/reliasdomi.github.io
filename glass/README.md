# Vidrio líquido del portafolio

Islas de vidrio WebGL2 sobre el HTML estático de `index.html`.

- `src/components/liquid-glass/`: copia sin cambios de [Liquid Glass UI](https://github.com/bilalgursen/liquid-glass) (MIT, bilalgursen). Solo se usa `glass-layer.tsx` (+ `engine.ts`, `dom-snapshot.ts`); el resto no entra al bundle.
- `src/main.tsx`: monta `GlassLayer` como primer hijo de elementos que ya existen (nav, botones del hero, HUD, recuadro del mapa). Sin JS o sin WebGL2 se queda el CSS actual.

Compilar después de cambiar algo (el resultado se commitea):

```sh
cd glass && npm install && npm run build   # → ../assets/glass.js
```
