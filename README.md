# ARA 1793 — Sports Photography Planner

English · [Português](README.pt-BR.md) · [Español](README.es.md)

![demo](assets/demo.gif)

![logo](assets/logo.svg)

**Be in position before the moment happens.**

## What it does

Ranks shooting positions by editorial priority, available light and access, so the shot list for the match is decided before warm-up ends.

Input JSON: `{"items":[{"name":"...", `priority`, `light`, `access`}]}` — see `exemplo/exemplo.json`.
Interface: camera sideline map, dark premium dashboard, accent `#f472b6`. Trilingual EN/PT/ES
(selector + saved preference, English by default).

## Demo result (fixed offline data, 2026-12-18)

| Item | Score | Verdict |
|---|---:|---|
| Finish-line head-on | 82.00 | Must-shoot position |
| Corner flag low angle | 81.00 | Must-shoot position |
| Crowd wide shot | 78.00 | Must-shoot position |
| Bench reaction | 65.00 | Good coverage |

Average **76.50** · best **Finish-line head-on** · totals `{"priority": 33.0, "light": 30.0, "access": 28.0}`

![print](assets/print.png)

![grafico](assets/grafico.svg)

## Run it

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

## Tests

`make check` — unit/integration tests (including EN/PT/ES dictionary parity and the
three READMEs), deterministic `grafico.svg` diff, demo and the example command.

## Privacy

Local-first: binds only `127.0.0.1:17930`, standard library only, zero
dependencies, no CDN, no telemetry, no external network.

## Honest limits

Planning aid only: accreditation, pitch-side access and safety zones are set by the organiser. Never enter restricted areas for a shot.

## License

MIT © 2026 allyxzs — see [LICENSE](LICENSE).
