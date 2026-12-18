# ARA 1793 — Planificador de Fotografía Deportiva

[English](README.md) · [Português](README.pt-BR.md) · Español

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Estate en posición antes de que pase el momento.**

## Qué hace

Ordena posiciones de foto por prioridad editorial, luz disponible y acceso, para decidir la lista de fotos antes de que termine el calentamiento.

Input JSON: `{"items":[{"name":"...", `priority`, `light`, `access`}]}` — see `exemplo/exemplo.json`.
Interface: camera sideline map, dark premium dashboard, accent `#f472b6`. Trilingual EN/PT/ES
(selector + saved preference, English by default).

## Resultado de la demo (datos fijos sin conexión, 2026-12-18)

| Elemento | Nota | Veredicto |
|---|---:|---|
| Finish-line head-on | 82.00 | Must-shoot position |
| Corner flag low angle | 81.00 | Must-shoot position |
| Crowd wide shot | 78.00 | Must-shoot position |
| Bench reaction | 65.00 | Good coverage |

Average **76.50** · best **Finish-line head-on** · totals `{"priority": 33.0, "light": 30.0, "access": 28.0}`

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Cómo ejecutarlo

```sh
make check
./bin/ara1793 demo
./bin/ara1793 plan exemplo/exemplo.json
./bin/ara1793 grafico assets/grafico.svg
./bin/ara1793 serve   # http://127.0.0.1:17930
```

## API

- `GET /api/health` → `{"ok":true,"agente":"ara1793","porta":17930}`
- `GET /api/demo`
- `POST /api/plan` with the JSON above

## Pruebas

`make check` — unit/integration tests (including EN/PT/ES dictionary parity and the
three READMEs), deterministic `grafico.svg` diff, demo and the example command.

## Privacidad

Local-first: binds only `127.0.0.1:17930`, standard library only, zero
dependencies, no CDN, no telemetry, no external network.

## Límites honestos

Planning aid only: accreditation, pitch-side access and safety zones are set by the organiser. Never enter restricted areas for a shot.

## Licencia

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
