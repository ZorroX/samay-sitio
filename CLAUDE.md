# samay-sitio

Prototipos estáticos del sitio de Samay Eventos (3 opciones: A Álbum, B Editorial, C Banquete). HTML/CSS/JS sin build; GSAP 3.12.5, ScrollTrigger y Lenis 1.1.13 desde CDN. Publicado con GitHub Pages desde la rama `main` (raíz). La idea y las decisiones viven en `C:\codebase\converzuz-studio\ideas\samay-eventos`; la copia de trabajo original está en `converzuz-studio/render/samay-sitio/`.

Probar local: `python -m http.server` en esta carpeta. Las fotos son provisionales (Wikimedia Commons y cuadros del video de IA).

<!-- manager:status-protocol -->
## Registro de estado (obligatorio)

Este proyecto lo supervisa un "manager" (`C:\codebase\CLAUDE.md`) que lee `STATUS.md` para saber cómo va. Reglas para **toda sesión de Claude** en este directorio:

1. **Al empezar**: lee `STATUS.md` para retomar contexto.
2. **Cada vez que hagas algo relevante** (cambio de código, decisión, bug, deploy, bloqueo) y **siempre antes de terminar la sesión**, actualiza `STATUS.md`:
   - Ajusta los campos de cabecera: `Estado`, `Última actualización` (fecha ISO), `Resumen`, `Próximos pasos`, `Bloqueos`.
   - Agrega una línea al inicio de la `Bitácora` con formato `- AAAA-MM-DD — qué se hizo → resultado/estado`.
3. No borres entradas de la bitácora (la más reciente arriba). Sé breve y factual. Nunca pongas secretos ni tokens.
4. Valores de `Estado`: `activo`, `pausado`, `bloqueado`, `terminado`, `archivado`.
<!-- /manager:status-protocol -->
