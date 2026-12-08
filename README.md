# EcoRuta — Reto Postobón PET

Prototipo del proyecto final, Cátedra Industria TI 02-2026 (UNAL Medellín, Equipo 5).
**Reto:** fortalecer la trazabilidad del PET recuperado y la economía circular territorial,
integrando recicladores, puntos de acopio, rutas, plantas y ciudadanía.

Docs del curso en la raíz: informe del proyecto, rúbrica Entrega 1, lineamientos Entrega 2 y `PRD.md`
(especificación del prototipo).

## Estructura

- `prototype/` — prototipo **solo-Frontend** (Preact + Vite). Sin backend: todo con datos mock.
- `ui-reference/` — PNG/SVG de referencia visual (solo móvil 390px).
- `PRD.md` — qué incluye el prototipo y criterios de aceptación.

## Cómo ejecutar el prototipo

Requisito: Node 18+.

```bash
cd prototype
npm install
npm run dev -- --host
```

Abrir en el navegador (misma red si es desde el celular):

- Local: http://localhost:5173/
- Red: http://TU-IP:5173/ (la terminal muestra la IP, ej. `http://192.168.1.21:5173/`)

## Qué se puede hacer

Flujo demo con el lote `ECO-2026-0847` / `Lote #1234 · 15kg`. 12 rutas en 5 perfiles:

| Perfil | Rutas | Acciones |
|---|---|---|
| Reciclador (Luz opera el punto) | `/`, `/reciclador/nuevo`, `/reciclador/calidad`, `/reciclador/lotes`, `/reciclador/bono` | Registrar lote (peso, origen, escaneo QR offline), elegir calidad Alta/Media/Baja, **Confirmar estado** → éxito + bono $5.000 solo si Alta, ver notificación de la planta |
| Ciudadano (Valentina) | `/ciudadano/puntos`, `/ciudadano/aporte`, `/ciudadano/perfil`, `/ciudadano/reportar` | Ver puntos en mapa, aporte y trazabilidad del lote, reportar estado |
| Hernando (SMS, sin app) | `/hernando/sms` | Ver comprobantes S1–S4 del reciclador con celular básico |
| Conductor (Carlos) | `/ruta/dia` | Ruta por kg, simular trancón, escaneos, cierre de turno |
| Planta (Andrea) | `/planta/panel` | Lotes en tránsito, verificación con mismo checklist, decisión separada (aceptar/acondicionar/rechazar), tablero |

Reglas que respeta el prototipo (rúbrica Entrega 1): Hernando nunca registra ni escanea;
solo Luz crea lotes; calidad unificada Alta/Media/Baja; el rechazo es decisión de planta con motivo.

## Notas

- Diseño solo móvil (contenedor 390px).
- `npm run build` verifica que el prototipo compila.
