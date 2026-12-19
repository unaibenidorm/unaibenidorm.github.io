# unaibenidorm.github.io

Portfolio personal de **Unai Lomas Javaloyes** — Especialista en TI, ciberseguridad, Linux y desarrollo open source.

🔗 **En línea:** [https://unaibenidorm.github.io/](https://unaibenidorm.github.io/)

![Vista previa del portfolio](assets/img/og-image.png)

---

## ✨ Qué incluye

- **Bilingüe ES / EN** — cambio inmediato sin recargar, persistente en `localStorage` y con atributos traducidos (`aria-label`, `alt`, `placeholder`).
- **Tema oscuro / claro** — oscuro por defecto, claro estilo Adwaita, sin parpadeo al cargar (script temprano en `<head>`).
- **Hero** con retrato, tarjeta de terminal tipo `neofetch`, chips flotantes, rotador de roles y estadísticas.
- **Marquee** de tecnologías con iconos SVG enmascarados (35 iconos locales).
- **Sobre mí**, **Stack** (4 bloques), **Proyectos** (2 destacados + 5 tarjetas + CTA a GitHub).
- **Trayectoria** — experiencia, formación y certificaciones destacadas.
- **Certificaciones** — 43 credenciales reales con filtros por categoría, buscador, "mostrar todas" y enlaces de verificación oficiales.
- **Contacto** — email, copiar al portapapeles con toast, LinkedIn y GitHub.
- **Extras** — 404 con terminal, `sitemap.xml`, `robots.txt`, `site.webmanifest`, Open Graph/Twitter Card, JSON-LD (`Person`), imágenes optimizadas (WebP), fuentes variables autoalojadas, accesibilidad (skip link, foco visible, `aria-*`, `prefers-reduced-motion`) y estilos de impresión.
- **Cero dependencias y cero frameworks**: HTML + CSS + JavaScript vanilla. Solo se hace una llamada opcional a la API pública de GitHub para actualizar estrellas y nº de repos (con valores de reserva si falla o se agota el límite).

## 🗂 Estructura

```text
.
├── index.html                  # Página principal (ES/EN, sprite SVG inline)
├── 404.html                    # Página 404 estilo terminal
├── assets/
│   ├── css/styles.css          # Todos los estilos (tokens, componentes, responsive)
│   ├── js/main.js              # Interacciones + dataset de certificaciones
│   ├── fonts/                  # Space Grotesk, Inter, JetBrains Mono (woff2 variables)
│   ├── icons/tech/             # 35 iconos SVG de tecnologías
│   └── img/                    # Avatar, capturas WebP, favicons, og-image.png
├── site.webmanifest
├── sitemap.xml · robots.txt
├── .nojekyll                   # Publicación directa en GitHub Pages
└── LICENSE                     # MIT (código del sitio)
```

## 🚀 Desarrollo local

No necesita build. Sirve la carpeta con cualquier servidor estático:

```bash
python3 -m http.server 8000
# abre http://localhost:8000
```

## ✏️ Cómo editar el contenido

- **Textos bilingües:** cada texto existe dos veces, `<span class="es">…</span>` y `<span class="en">…</span>` (o `<p class="es">` / `<p class="en">`). El CSS muestra solo el que coincide con `html[lang]`.
- **Atributos traducibles:** `data-es-aria-label` / `data-en-aria-label`, `data-es-placeholder` / `data-en-placeholder`, `data-es-alt` / `data-en-alt` y `data-es-title` / `data-en-title`; `main.js` los sincroniza.
- **Certificaciones:** array `CERTS` en `assets/js/main.js`. Cada entrada admite `title`, `issuer` (clave de `ISSUERS`), `cat`, `type`, `date`, `skills: { es, en }`, `meta: { es, en }` y `verify`.
- **Estadísticas de GitHub:** los valores estáticos (`29` estrellas, `7` repos) se actualizan solos si la API responde.
- **Colores y tipografía:** tokens CSS en `:root`, `html[data-theme='dark']` y `html[data-theme='light']` al principio de `assets/css/styles.css`.

## 🌐 Publicación

El sitio se sirve con **GitHub Pages** directamente desde la rama `main` (carpeta raíz) de este repositorio. Al ser un repositorio `usuario.github.io`, la URL publicada es `https://unaibenidorm.github.io/`.

## 🔒 Privacidad

Este repositorio solo publica información profesional y de contacto que ya es pública (email, ciudad, perfiles de GitHub y LinkedIn, certificados). **No** incluye DNI, dirección postal, teléfono ni números de identificación personal.

## 🎨 Créditos y licencias

- Código del sitio: [MIT](LICENSE).
- Tipografías: [Space Grotesk](https://fonts.google.com/specimen/Space+Grotesk), [Inter](https://fonts.google.com/specimen/Inter) y [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono), bajo SIL Open Font License 1.1.
- Iconos de tecnologías: [Simple Icons](https://simpleicons.org/) (CC0 1.0), integrados como SVG locales.
- Capturas, avatar y proyectos: obra propia de Unai Lomas Javaloyes. Los proyectos de software se publican bajo GPL-3.0 en sus respectivos repositorios.

---

Hecho con ♥ y software libre.
