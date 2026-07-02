# Documentación de uso de IA – Colorfly Studio

## Herramienta utilizada
Claude (claude.ai)

---

## Prompt 1

### Mi prompt:
"Estoy construyendo una app web estática con HTML5, CSS3 y JavaScript vanilla. Necesito un generador de paletas de colores con las siguientes especificaciones: selector de tamaño (6, 8 o 9 colores), generación aleatoria en formato HEX y HSL, render dinámico con createElement, microfeedback tipo toast con transición CSS, y HTML semántico con aria attributes para accesibilidad básica. Sin frameworks ni librerías externas."

### Respuesta de la IA:
Generó la estructura completa separando responsabilidades: funciones `generarColorHex()` y `generarColorHSL()` independientes, `renderizarPaleta()` que itera el array con forEach y crea nodos con createElement, y `mostrarToast()` con setTimeout. El CSS usó variables con `:root`, Grid con `auto-fill` y `minmax` para layout responsive, y transición en el toast con `opacity` y `transform`.

### Análisis:
- ¿Funcionó? Sí a la primera
- ¿Qué estuvo bien? La separación en funciones con responsabilidad única y el uso de `aria-live="polite"` para el toast
- ¿Qué ajusté? Los rangos de S y L en HSL — los valores por defecto generaban colores muy saturados o demasiado oscuros para una paleta de branding

---

## Prompt 2

### Mi prompt:
"El HSL que generás produce colores demasiado extremos. Necesito acotar los rangos: saturación entre 40-80% y luminosidad entre 35-65% para que los colores sean utilizables en contextos de branding. Además, quiero que cada tarjeta muestre el código HEX pero use HSL como background-color para tener más control visual."

### Respuesta de la IA:
Ajustó `generarColorHSL()` usando `Math.floor(Math.random() * 40) + 40` para S y `Math.floor(Math.random() * 30) + 35` para L. También separó el objeto de color en `{ hex, hsl }` para que cada tarjeta renderice con HSL pero muestre el HEX.

### Análisis:
- ¿Funcionó? Sí
- La separación del objeto en dos propiedades fue una decisión técnica clave — permite mostrar un formato y renderizar con otro

---

## Prompt 3

### Mi prompt:
"¿Cómo verifico con DevTools que el classList.add('visible') se ejecuta correctamente en el toast y que la transición CSS está funcionando? Dame el flujo de debugging."

### Respuesta de la IA:
Explicó cómo usar el panel Elements para inspeccionar el nodo del toast en tiempo real, activar/desactivar clases manualmente desde DevTools para testear la transición, y usar console.log con el elemento para verificar su estado antes y después del click.

### Análisis:
- ¿Funcionó? Sí
- Aprendí a testear transiciones CSS directamente desde el panel Elements sin modificar el código

---

## Reflexión final

### ¿Qué mejoró al iterar los prompts?
El primer prompt fue suficientemente específico para obtener una base funcional. La iteración sirvió para ajustar detalles técnicos concretos — rangos de HSL y separación del modelo de datos — más que para corregir errores estructurales.

### ¿Qué aprendí sobre cómo formular prompts?
Incluir las restricciones técnicas desde el inicio (vanilla JS, sin librerías, aria attributes) evita que la IA proponga soluciones con dependencias innecesarias. Ser específico sobre el comportamiento esperado reduce las iteraciones.

### ¿La IA cometió algún error?
Los rangos de HSL por defecto no eran adecuados para el contexto de branding — colores demasiado saturados o muy oscuros. No fue un error técnico sino una decisión de diseño que tuve que ajustar manualmente.

### ¿Qué decisiones tomé yo como desarrollador?
- Elegí separar el objeto de color en `{ hex, hsl }` para desacoplar el formato visual del formato de display
- Decidí usar `aria-live="polite"` en el toast para que los lectores de pantalla anuncien el feedback sin interrumpir
- Puse el script al final del body en lugar de usar DOMContentLoaded para mantener el código más simple