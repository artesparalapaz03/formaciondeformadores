# Artes para la Paz - Landing Page

Página web responsiva para el proyecto "Artes para la Paz" con diseño moderno y colores vibrantes.

## 📋 Estructura

### Secciones completadas:

1. **Navbar Sticky**
   - Logo a la izquierda
   - Links de navegación: ¿Qué es?, Gestión del conocimiento, Circulación de saberes, Herramientas
   - Dropdown en "Herramientas" (Cartografía, Preguntas, P.A. Psicológicos)
   - Menú hamburguesa en móvil
   - Fondo azul navy (#1e1e4f), texto blanco

2. **Hero - Carrusel Automático**
   - Altura: 90vh (responsive)
   - Carrusel con 4 imágenes (cambio automático cada 4 segundos)
   - Overlay degradado: amarillo → cyan → magenta
   - Logos institucionales al pie (Culturas, Universidad de Antioquia)
   - Círculos decorativos en los bordes (azul, magenta, amarillo)
   - Indicadores interactivos de slide

3. **Sección "¿Qué es Artes para la Paz?"**
   - Fondo degradado: morado/lila → rosado
   - Título grande centrado
   - Textos descriptivos con énfasis en itálica
   - Responsive a todos los tamaños

4. **Galería "En el territorio"**
   - 4 fotos circulares (Antioquia, Córdoba, SAI, Chocó)
   - Nombres en color amarillo/magenta
   - Efectos hover (escala y glow)
   - Grid 4x1 en desktop, 2x2 en tablet, 1x4 en móvil

## 📁 Archivos

- **index.html** - Estructura HTML completa
- **styles.css** - Estilos responsive (768px, 480px breakpoints)
- **main.js** - Interactividad (carrusel, dropdown, hamburguesa)
- **README.md** - Esta documentación

## 🎨 Paleta de Colores

```
Navy (navbar): #1e1e4f
Purple gradient: #6b3fb8 → #d946a6
Magenta: #ff006e
Yellow: #ffde00
Cyan: #00d9ff
White: #ffffff
```

## 🚀 Cómo usar

1. Reemplaza las imágenes placeholder con las reales:
   - `hero-antioquia.jpg`, `hero-cordoba.jpg`, `hero-sai.jpg`, `hero-choco.jpg`
   - `foto-antioquia.jpg`, `foto-cordoba.jpg`, `foto-sai.jpg`, `foto-choco.jpg`
   - `logo-artes.svg`, `logo-culturas.svg`, `logo-universidad.svg`

2. Abre `index.html` en el navegador o usa Live Server

## 📱 Responsive Breakpoints

- **Desktop**: 1400px (full layout)
- **Tablet**: < 768px (grid 2x2 gallery, hamburger menu)
- **Mobile**: < 480px (grid 1 column, optimized spacing)

## ✨ Características JavaScript

- ✅ Carrusel automático con transiciones suaves
- ✅ Menú hamburguesa con animación
- ✅ Dropdown interactivo en "Herramientas"
- ✅ Scroll suave a secciones
- ✅ Indicadores de slide clickeables
- ✅ Efectos hover en galería

## 🔜 Siguientes pasos

- Agregar más secciones (testimonios, contacto, etc.)
- Conectar formularios a backend
- Optimizar imágenes
- Configurar dominio y hosting
