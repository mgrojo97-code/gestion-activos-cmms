# Plataforma de gestión de activos CMMS · ACT010-B

Proyecto docente del grupo de Gestión de Activos, UTFSM Viña del Mar. Histórico simulado 2025 y programa propuesto 5–9 enero 2026. No se han ejecutado las órdenes ni observado beneficios.

## Abrir sin instalar software
El directorio `docs/` contiene la versión estática ya compilada. En GitHub, sube **el contenido de esta carpeta de proyecto** (con `docs/`, `src/`, `public/`, `tests/`, `package.json`, `package-lock.json`, `vite.config.ts`, `tsconfig.json`, `index.html` y este README). No subas node_modules.

1. Desde el repositorio vacío, elige **uploading an existing file** o Add file → Upload files.
2. Extrae el ZIP y arrastra sus archivos y carpetas (no el ZIP).
3. Pulsa Commit changes. Comprueba que la rama se llama main y que docs contiene index.html y assets y data.
4. Settings → Pages → Build and deployment → Deploy from a branch → main → /docs → Save.
5. Abre el enlace que GitHub Pages indique. Tras modificar código, genera de nuevo docs con npm run build.

## Desarrollo local
Requiere Node.js LTS compatible con Vite. Desde la carpeta:
```sh
npm ci
npm run dev
npm test
npm run build
npm run preview
```
Tecnologías: React, TypeScript, Vite, Papa Parse, Plotly.js, Vitest. Solo ejecución de navegador, sin servidor de cálculo. Las rutas relativas permiten publicar en un subdirectorio. El build conserva .nojekyll por medio de public/.nojekyll.

## Fuentes y alcance
`public/data` mantiene los ocho CSV originales 00–07 del caso. El CSV 07 se agrega únicamente a la descarga 00 y no sustituye exposición, fallas confirmadas ni cartera. `src/core/engine.ts` separa importación y cálculos de la interfaz. `src/reference.json` conserva los controles del Excel final del grupo y decisiones FMECA/RCM del compresor U-100-K-008; los controles no se usan para calcular indicadores. Las decisiones de ingeniería, rutas RCM, propuestas de intervención e hipótesis son editables y requieren revisión grupal; los datos de fuente no justifican un intervalo P–F ni una tarea cíclica específica.

## Validación
Base: 1587 filas originales, 106 exclusiones cronológicas, 1481 filas tratadas, 327 avisos, 2580,5 h, CLP 511.950.484. Con lote: 1591, 1 duplicado exacto, 1484 tratadas, 328 avisos, 2586,5 h, CLP 513.150.484. El lote se presenta como estado booleano idempotente; reabrir estado base+lote no añade otro lote.

Cohorte: Correctivo, no planificado, aviso no vacío, creación 2025, estado CERRADA y fin válido antes del 01/01/2026. Horas y costo por fila sin duplicados exactos; avisos únicos. Conflictos de modo se agrupan en categoría de revisión para no asignar el aviso dos veces. Corte N/Q y D/N para el mismo subconjunto. Conteos exactos, tolerancia 0,000001 para horas y cortes, 1 CLP para moneda.

Pruebas de programación: TF-01, TF-05, TF-07 y TF-10, 25 HH; conflicto hipotético TF-01 + TF-02: 16 HH y 4 personas el lunes, excede 12 HH y 2 técnicos. TF-06 y TF-09 retenidas por preparación y escalamiento. La estimación económica del sello es negativa y no elimina obligación de revisión de seguridad.

La página Validación muestra los resultados reales de la carga. Para completar la entrega audiovisual, exporta concordancia y captura base, cambio de filtro, lote y conflicto real; registra las comprobaciones del grupo. No afirmar que se ha publicado o ejecutado una intervención si todavía no ha sucedido.
