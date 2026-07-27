# Manual de Preparaciones · Hospital Universitario San Rafael de Tunja

Manual interactivo y mnemotécnico de preparación de exámenes y procedimientos diagnósticos, basado en el manual institucional **CE-M-03** (v.1, 2025-08-19) del [Hospital Universitario San Rafael de Tunja](https://hospitalsanrafaeltunja.gov.co/).

Sitio estático (HTML + CSS + JavaScript, sin frameworks ni build) pensado para publicarse con GitHub Pages.

## Contenido

- **45 procedimientos** organizados en 5 especialidades: Resonancia Magnética, Cardiología (adulto y pediátrica), Gastroenterología y Endoscopia, Radiología e Imágenes Diagnósticas, y Hemodinamia e Intervencionismo.
- **256 pruebas de laboratorio clínico** con buscador instantáneo por nombre o código interno.
- **Modo repaso**: tarjetas de memoria (flashcards) por especialidad para reforzar retención.
- Búsqueda global, modo claro/oscuro y vista de impresión por procedimiento.

## Estructura

```
index.html
assets/
  css/style.css        # sistema de diseño (colores de marca, tipografía, layout)
  js/icons.js           # set de íconos SVG propio
  js/app.js              # renderizado e interactividad
  data/procedures.js   # contenido de los 45 procedimientos
  data/labs.js           # las 256 pruebas de laboratorio
  img/                     # logo y favicons
```

## Desarrollo local

No requiere instalación. Sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8080
```

Y abre `http://localhost:8080/`.

## Fuente

Contenido extraído del PDF oficial `Manual_MANUAL_DE_PREPARACIONES_EXAMENES_Y_PROCEDIMIENTOS_DIAGNOSTICOS.pdf`. Ante cualquier duda sobre una preparación, confirme siempre con el servicio que realizará el examen.
