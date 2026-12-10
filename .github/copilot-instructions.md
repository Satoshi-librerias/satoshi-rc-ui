# Copilot: reglas del repositorio

## Proposito

Reglas universales; el detalle del proyecto vive en `AGENTS.md`.

## Operaciones

- Usa `ops-lifecycle` para `.ops/`; si no existe, ejecuta bootstrap antes de
  desarrollar.
- Al iniciar, registra objetivo, archivos, hallazgos y siguiente paso en
  `PROGRESS.md` o `.ops/project/handoff.md`; actualiza al avanzar.

## Idioma

- Responde en el idioma del ultimo mensaje.
- Codigo, comentarios, commits, logs y `.ops/` usan ASCII sin diacriticos.
- La UI sigue la convencion del proyecto.

## Entorno

- Usa bash; no CMD, PowerShell, `.bat`, `.cmd` ni sintaxis exclusiva.
- Usa `npm`, respeta CRLF/LF y usa comillas simples para JSON en curl.

## Trabajo

1. Lee antes de escribir; cambios minimos, completos y sin TODOs.
2. Valida con el camino minimo: compila, prueba o ejecuta.
3. Si falla, prueba una alternativa antes de declarar imposible.
4. No hagas commit ni push; deja el working tree para revision humana.
5. Si piden mensaje, usa Conventional Commits ASCII sin secretos.

## Arquitectura

La libreria vive en `projects/satoshi-ui/src`: `components/` para UI y `libs/`
para codigo transversal. Direccion: `components -> libs`.

- Usa Tailwind responsive (`sm:`, `md:`, `lg:`), sin CSS inline.
- DaisyUI proporciona componentes y tokens; crea solo lo que no cubra.
- Organiza componentes en `components/<nivel>/<nombre>/` y exportalos por
  barril.
- Comparte logica en `libs/<modulo>/`.
- Usa un solo import por alias; valores y tipos van juntos.
- Los modulos internos de `libs` importan mediante `@libs/<modulo>`.
- Usa JSDoc en espanol sin caracteres especiales; ESLint valida `jsdoc/*`.

## Pruebas y calidad

- Pruebas centralizadas en `projects/satoshi-ui/test/`, reflejando `src/`.
- Importa desde `@libs`, `@components` y `@test/*`.
- Todo componente nuevo o modificado requiere prueba unitaria propia.
- Mantiene 100% de statements, branches, functions y lines.
- Seguridad o rendimiento: ejecuta `test:security`, `test:performance` y
  `audit:security`.
- Usa la skill local `quality-assurance`.

## Validacion

Ejecuta `npm test`, `npm run lint`, `npm run format:check`, `npm run build:lib`,
`npm run build` y `npm run build:storybook`.

## Dependencias

- Instala con `npm install`, nunca `npm ci`.
- No crees ni commits `package-lock.json`; esta ignorado.

## Adopcion

Copia este archivo, las skills y workflows a sus ubicaciones `.github`.
