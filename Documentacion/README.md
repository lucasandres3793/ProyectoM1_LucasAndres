# Colorfly Studio – Generador de Paletas de Colores

## Descripción
Aplicación web estática e interactiva que genera paletas de colores aleatorias para equipos de branding y diseño. Desarrollada como Proyecto Integrador del Módulo 1 de SoyHenry.

## Demo
🔗 [Ver demo en vivo](https://lucasandres3793.github.io/ProyectoM1_LucasAndres/)

## Funcionalidades
- Selección de tamaño de paleta: 6, 8 o 9 colores
- Generación de colores aleatorios en formato HEX y HSL
- Visualización de cada color con su código HEX
- Microfeedback visual (toast) al generar una paleta
- HTML semántico y accesibilidad básica

## Tech Stack
- HTML5
- CSS3 (Grid, Flexbox, variables CSS)
- JavaScript vanilla (DOM, eventos, arrays)
- Git + GitHub
- GitHub Pages

## Estructura del proyecto
ProyectoM1_LucasAndres/
├── Desarrollo/
│   ├── index.html
│   ├── style.css
│   └── app.js
├── Documentacion/
│   └── README.md
├── index.html
├── style.css
└── app.js

## Cómo ejecutar localmente
1. Cloná el repositorio:
```bash
   git clone https://github.com/lucasandres3793/ProyectoM1_LucasAndres.git
```
2. Abrí el archivo `index.html` en tu navegador

No requiere instalación de dependencias ni servidor.

## Cómo deployar
1. Subí los archivos a un repositorio público en GitHub
2. Andá a Settings → Pages
3. Seleccioná rama `main` y carpeta `/ (root)`
4. Guardá — en 2-3 minutos el sitio estará publicado

## Decisiones técnicas
- **CSS Grid** para el layout de la paleta: permite un grid responsive sin media queries manuales usando `auto-fill` y `minmax`
- **Variables CSS** para mantener consistencia visual y facilitar cambios de tema
- **HSL para renderizar, HEX para mostrar**: HSL da colores más equilibrados visualmente; HEX es el formato estándar que los diseñadores usan
- **Toast en lugar de alert**: mejor UX, no interrumpe el flujo del usuario
- **Script al final del body**: garantiza que el DOM esté listo antes de que JS intente seleccionar elementos

## Autor
Lucas Andres — SoyHenry Web Fullstack Bootcamp