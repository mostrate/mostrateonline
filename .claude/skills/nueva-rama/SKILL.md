---
name: nueva-rama
description: Crear la rama de trabajo de una tarea de Mostrate con la convención feature/fix/bug + ID MOS-n, y nombrar el PR. Usar al empezar un ticket, al pedir "crear/abrir una rama", "arrancar la tarea MOS-n", o al corregir algo de una rama ya integrada.
---

# Nueva rama de Mostrate

Cada tarea de la base **Tareas** de Notion tiene un ID único `MOS-n`
(propiedad **ID**). Ese ID identifica el trabajo en ramas y PR. La convención
completa está en la sección 14 de `DOCS.md`; esta skill es su procedimiento.

## Nombre de la rama

```
<tipo>/MOS-<n>-<descripcion-corta>
```

| Tipo | Cuándo |
|---|---|
| `feature/` | Trabajo de un ticket (funcionalidad, contenido, docs, configuración). Es el caso por defecto. |
| `fix/` | Corrección de un ticket cuya rama ya se integró a `main`: se abre una rama nueva con el **mismo** `MOS-n`. |
| `bug/` | Un error encontrado en `main` que no es seguimiento de una rama reciente. Si no tiene ticket, se crea uno primero. |

- Solo estos tres prefijos; no usar `feat/`, `chore/`, `docs/`, `codex/` ni otros.
- `MOS` en mayúsculas; la descripción en minúsculas, en español, con guiones,
  sin tildes ni `ñ`, de 2 a 5 palabras. Ej.: `feature/MOS-29-sacar-ubicacion-formulario`.
- Si no se conoce el ID, pedirlo o buscar la tarea en Notion; no inventarlo.
  Sin ticket, pedir que se cree antes de abrir la rama.

## Crear la rama

1. Revisar `git status`: no descartar ni arrastrar cambios ajenos.
2. `git fetch origin`
3. `git switch -c <tipo>/MOS-<n>-<descripcion> origin/main --no-track`

La rama siempre sale de `origin/main` actualizado. Después se actualiza con
`git rebase origin/main` y se publica con `git push --force-with-lease`
(sección 14 de `DOCS.md`).

## PR

- Título: `MOS-<n>: descripción` (ej.: `MOS-29: Sacar el campo ubicación del formulario`).
- Incluir en la descripción el link a la tarea de Notion.
- No hace falta tocar la tarea a mano: la Action `notion-pr` completa su
  propiedad **PR** y la pasa a *Code Review* al abrir el PR, y a *Done* al
  integrarlo. Por eso el `MOS-n` tiene que estar en el título o en la rama.
- Los mensajes de commit siguen en imperativo y en español; el ID no es
  obligatorio en cada commit porque la rama y el PR ya lo llevan.

Crear commits, pushear o abrir el PR solo cuando el usuario lo pida.
