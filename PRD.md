# PRD — Prototipo EcoRuta
**Reto Postobón: Trazabilidad y Economía Circular del PET**
**Entrega 2 — Cátedra Industria TI 02-2026 | Equipo 5 UNAL Medellín**
Versión: 1.0 | Fecha: 2026-12-08 | Estado: Para prototipar

Equipo: Tomás Murillo Aristizabal, Sebastián Cadavid Ahumada, Juan Estevan Sinitave Rojas, Luis Santiago Martínez Duarte, Samuel Leon Serna.

Este documento es la única fuente de verdad para construir el prototipo de la Entrega 2. Corrige explícitamente las observaciones de la Rúbrica Entrega 1.

---

## 1. Producto

**EcoRuta** es un flujo digital compartido de logística de reversa del PET que conecta 5 actores en un solo historial por lote:

Ciudadanía descubre programa (etiqueta QR + WebApp) → Reciclador entrega material → Centro de acopio inspecciona, pesa, registra e imprime QR → Ruta despacha escaneando → Planta verifica/reclasifica y retroalimenta → Datos alimentan rutas, tablero y campaña.

Propuesta de valor: sin flujo de información común, Postobón no puede saber cuánto PET se recupera, de dónde viene, en qué estado está ni si llega a planta. EcoRuta crea ese flujo.

Ideas integradas (priorización PNI documentada):
- **Núcleo:** Idea 2 Historial por lote (QR + offline + SMS/impreso), Idea 4 Estándares calidad (checklist + semáforo), Idea 5 Difusión (QR etiqueta → WebApp mapa/horarios/guía).
- **Soporte:** Idea 1 Puntos de recolección (red territorial + temporales eventos), Idea 3 Horarios/rutas flexibles por acumulado.

## 2. Problema que demuestra el prototipo (4 fallas)

1. **Sin trazabilidad:** registros en cuaderno + doble digitación → errores, sin evidencia si lote se pierde/altera.
2. **Sin criterio calidad común:** reciclador no sabe si aceptan, centro inspecciona sin guía, planta rechaza sin retroalimentar → desconfianza y pérdida de material reaprovechable.
3. **Logística a ciegas:** rutas visitan puntos vacíos, otros se saturan → material expuesto a robo/deterioro.
4. **Baja participación y exclusión:** ciudadano no sabe dónde/cómo entregar; soluciones solo-smartphone excluyen a recicladores con celular básico / sin conectividad (ej. Hernando).

## 3. Objetivos del prototipo (rueda de inversionistas, pitch 10 min)

1. Demostrar el recorrido completo de **un lote** de punta a punta sin inconsistencias de rol/dispositivo/calidad.
2. Demostrar inclusión: Hernando **nunca** usa smartphone ni registra ni escanea en el prototipo.
3. Demostrar lenguaje calidad único en todas las pantallas.
4. Demostrar valor para Postobón: trazabilidad conciliada + tablero por centro/región.
5. Ser navegable en 10 min por 5 roles sin backend real (datos mock + offline simulado).

## 4. Usuarios, roles y dispositivos (regla anti-rúbrica)

| Actor | Persona base | Dispositivo en prototipo | Permisos |
|---|---|---|---|
| **Reciclador oficio** Hernando, 52 | Celular básico + tarjeta plastificada semáforo + costal. Sin smartphone, sin datos. | **Solo SMS + comprobante impreso.** NO tiene app, NO registra, NO escanea, NO elige calidad. | Recibir SMS horario/ETA/código/peso/calidad/pago/resumen mensual. Entregar material. |
| **Ciudadana** Valentina, 22 | Smartphone. | **WebApp móvil sin descarga** (link QR etiqueta). Registro opcional. | Ver mapa/horarios/guía 3 pasos, entregar con QR personal, ver puntos/historial lote, redimir descuento. |
| **Encargada acopio** Luz Marina, 45 | Smartphone/tablet + báscula + impresora térmica QR + celular con modo offline. | **App Centro (rol único que crea lotes).** | Inspeccionar con checklist, clasificar semáforo, pesar, registrar, imprimir/reimprimir QR, entregar comprobante, despachar, ver acumulado/capacidad/ETA, recibir reclasificaciones planta. |
| **Conductor ruta** Carlos, 37 | Smartphone con soporte voz, camión. | **App Ruta.** | Ver ruta ordenada por llenado, navegación voz, ETA auto, escanear carga/descarga, ver capacidad camión, remisión digital, resumen turno. Nunca crea ni clasifica. |
| **Responsable planta** Andrea, 41 | Portátil/tablet en recepción + operario con escáner. | **Panel Planta Web.** | Ver lotes en tránsito, escanear recepción, ver historial+fotos, verificar muestra con mismo checklist, aceptar/reclasificar/rechazar con motivo, ver tablero. |
| **Admin Postobón (secundario)** | Portátil. | Mismo Panel Planta, vista analítica. | Ver kg por región, tasa rechazo por centro, participación. |

Regla de oro: **solo Luz crea y clasifica en origen; solo Andrea reclasifica en planta con motivo; Carlos solo mueve estados despacho/entrega; Hernando y Valentina solo aportan material.**

## 5. Alcance MVP prototipo / Fuera de alcance

**Dentro (clicable):**
- WebApp Valentina: home QR, mapa puntos + horarios, guía 3 pasos (vaciar, quitar tapa/etiqueta, aplastar), entrega con QR personal, puntos + redención + trazabilidad “tu PET llegó a planta”.
- Flujo SMS/impreso Hernando: maquetas de SMS (horario, comprobante código/peso/calidad, pago+bono, resumen mensual) + comprobante impreso.
- App Centro: panel acumulado vs capacidad + agenda recogida, checklist digital con fotos referencia, registro lote (código auto, peso, origen, fecha, responsable, fotos opcionales), impresión QR, sincronización offline simulada, despacho por escaneo, alertas capacidad.
- App Ruta: lista ruta priorizada, detalle punto, recálculo + aviso ETA, escaneo carga, capacidad camión, entrega planta + remisión + conciliación 12/12, resumen turno.
- Panel Planta: lotes en tránsito (peso + semáforo origen), recepción por escaneo, historial completo, verificación mismo checklist, decisión + motivo, notificación a centro, tablero (tasa rechazo por centro, calidad promedio, kg por región).
- Etiqueta Postobón con CTA + QR: `“Separa el PET y entrégalo — Escanea y encuentra tu punto”`.

**Fuera (mencionar como futuro, no prototipar funcional):**
Sensores IoT llenado, ruteo IA tiempo real, visión por computadora que sugiere calidad, báscula conectada automática, integración real ERP/API WhatsApp, bonos/puntos con pasarela pago real, login biométrico, multidioma.

## 6. Flujo end-to-end del lote (guion pitch)

Código ejemplo: `ECO-2026-0847`. Usar mismo código en todas las pantallas.

1. Valentina escanea QR etiqueta → WebApp → entrega 25 botellas en punto universidad → recibe puntos al instante.
2. Hernando recibe SMS horario → entrega costal a Luz → Luz inspecciona (semáforo) → pesa 18.4 kg → registra offline → imprime QR `ECO-2026-0847` → Hernando recibe SMS + papel: código/peso/calidad + pago con bono si alta.
3. Luz ve acumulado 70% → alerta capacidad → ve ETA Carlos → despacha escaneando.
4. Carlos ve ruta 6 puntos ordenada por kg → conduce con voz → avisa ETA auto → escanea carga → muestra capacidad restante → entrega en planta → remisión digital 12/12.
5. Andrea ve 12 en tránsito (10 verde/2 amarillo) → escanea recepción → compara checklist origen vs muestra → reclasifica **una sola vez** un lote alta→media por humedad con motivo → notifica a Luz → revisa tablero: centro X concentra reclasificaciones por humedad → programa capacitación.
6. Valentina ve en WebApp: “tu entrega va en lote ECO-2026-0847, recibido en planta” + redime descuento con código en caja.

## 7. Requerimientos funcionales detallados

### 7.1 WebApp Ciudadana (Valentina) — 5 pantallas
1. `W1 Descubrimiento:` hero programa, CTA + QR demo, botón “Encuentra tu punto”, testimonios recicladores voceros.
2. `W2 Mapa:` mapa mock Medellín/Valle Aburrá, lista puntos (universidad, tienda barrio, colegio, estación), filtros horario, estado orden/limpieza, botón “Cómo preparar”.
3. `W3 Guía:` 3 pasos con íconos, qué sí/no (semáforo simplificado), registro opcional para puntos.
4. `W4 Entrega:` QR personal + contador botellas, confirmación encargado en segundos, animación puntos acreditados al instante.
5. `W5 Mis aportes:` historial entregas, lote asociado + estado (recibido/en ruta/en planta), barra 25 botellas → descuento, botón compartir, botón redimir código caja.

Aceptación: sin registro obligatorio, carga <3s simulada, abandono si pide datos largos (no pedirlos).

### 7.2 Sistema Hernando (sin app) — 4 artefactos
1. `S1 SMS horario:` “EcoRuta: punto [X] recibe 8-12h, camión llega ~10:40”.
2. `S2 Comprobante impreso + SMS gemelo:` código, peso kg, calidad alta/media/baja, fecha, responsable Luz, texto “este registro protege tu pago”.
3. `S3 SMS pago:` valor base + bono si alta pagado **en punto inmediato**, no condicionado a planta.
4. `S4 SMS resumen mensual:` kg totales, calidad promedio, invitación vocero campaña.
5. Tarjeta plastificada guía semáforo (física, mostrar foto en pitch).

Aceptación: ningún flujo exige a Hernando escanear, instalar, ni tener datos. Si no hay señal, Luz entrega papel y SMS llega después (offline declarado).

### 7.3 App Centro Acopio (Luz) — 6 pantallas
1. `C1 Panel día:` kg acumulados auto (suma lotes) vs capacidad %, barra 70%, próxima recogida + ETA, botón “pedir recogida adicional si >85%”.
2. `C2 Inspección:` checklist digital único (limpieza, separación, humedad observable, compactación, etiquetas/tapas) cada ítem con foto referencia + ayuda; resultado sugiere semáforo pero Luz confirma.
3. `C3 Registro:` formulario mínimo: código auto `ECO-AAAA-####`, peso (ingreso único), origen (reciclador/ciudadano), fecha auto, responsable auto, calidad semáforo, fotos opcionales (máx 3). Botón “Guardar offline”. Estado sync: pendiente/sincronizado.
4. `C4 Impresión:` preview etiqueta QR + botón imprimir/reimprimir. QR contiene código + URL historial.
5. `C5 Despacho:` lista lotes listos con QR, escaneo a conductor, conciliación despachados vs recibidos planta, alerta si etiqueta ilegible → reimprimir detenido (vehículo detenido, regla seguridad).
6. `C6 Retroalimentación:` inbox reclasificaciones planta con motivo + tip corrección (“humedad: escurrir y secar”), botón “ver capacitación”.

### 7.4 App Ruta (Carlos) — 5 pantallas
1. `R1 Ruta día:` 6 puntos ordenados por kg + hora pico evitada, mapa, km/tiempo total.
2. `R2 Navegación:` indicaciones voz, botón grande no-manipulación, recálculo por trancón/cierre/clima + envío auto ETA por WhatsApp/SMS a centros.
3. `R3 Carga:` escáner QR lote, validación “etiquetado → carga rápida”, contador capacidad camión kg/m³, aviso “camión lleno”.
4. `R4 Descarga planta:` escaneo recepción, remisión digital auto, conciliación 12/12 sin papel.
5. `R5 Cierre turno:` resumen lotes, km, incidencias, franjas descarga planta.

Seguridad: toda gestión etiqueta ilegible solo con vehículo detenido.

### 7.5 Panel Planta (Andrea) — 5 pantallas
1. `P1 Tránsito:` tabla 12 lotes: código, origen, peso, semáforo origen, responsable, ETA. Integración mock API→ERP.
2. `P2 Recepción:` escaneo lote, muestra historial (origen/peso/responsable/semáforo/fotos).
3. `P3 Verificación:` **mismo checklist** que Luz (limpieza/separación/humedad/compactación) lado a lado origen vs planta.
4. `P4 Decisión:` radio **clasificación** (alta/media/baja) separado de **decisión** (aceptar / acondicionar permitido / rechazar). Si reclasifica o rechaza → motivo obligatorio + notificación auto a centro. Solo **una reclasificación** por lote en demo (evita repetición rúbrica Andrea).
5. `P5 Tablero:` KPIs: tasa rechazo por centro, reclasificaciones por motivo (ej. humedad), calidad promedio, kg recibidos por región/mes, alertas capacitación. Botón “generar reporte economía circular territorial”.

## 8. Mapa navegación prototipo (rueda inversionistas)

Ruta clicable sugerida (Figma / web estática):
`Etiqueta QR → W1 → W2 → W3 → W4 → W5` ↕ `S1→S2→S3→S4` → `C1→C2→C3→C4→C5→C6` → `R1→R2→R3→R4→R5` → `P1→P2→P3→P4→P5` → volver a `W5` trazabilidad cerrada.

Cada pantalla lleva header con actor + dispositivo + código lote persistente. Incluir toggle “Sin conexión” en C3 para demo offline→sincroniza.

## 9. Modelo datos mínimo (mock JSON)

```json
Lote { id: "ECO-2026-0847", peso_kg: 18.4, origen: "reciclador|ciudadano",
 punto_id: "acopio-laureles", fecha_recepcion: "2026-10-20T10:15",
 responsable_centro: "Luz Marina", calidad_origen: "alta|media|baja",
 checklist_origen: {limpieza: true, separacion: true, humedad_ok: true, compactacion: false},
 fotos: ["url1"], estado: "registrado|despachado|en_transito|recibido_planta|reclasificado|rechazado",
 despachos: [{actor:"Carlos", ts, tipo:"carga|entrega"}],
 verificacion_planta: {calidad_final:"media", decision:"acondicionar", motivo:"humedad mayor a acordada", responsable:"Andrea"},
 ciudadano_aporte: {usuario:"Valentina", botellas: 25, puntos: 120}
}
Punto { id, nombre, tipo:"universidad|tienda|colegio|estacion|evento", lat, lng, horario, capacidad_kg, acumulado_kg }
Usuario { id, rol, nombre, canal:"app|webapp|sms", telefono_opcional }
```

Estados permitidos y quién los cambia: `registrado (Luz) → despachado (Luz+Carlos escaneo) → en_transito (Carlos) → recibido_planta (Andrea escaneo) → aceptado/acondicionado/rechazado (Andrea)`. Prohibido: reciclador cambia estado/calidad.

## 10. Reglas calidad unificadas (todas las pantallas igual)

- **Verde/Alta:** limpio, separado, seco, compactado → apto directo → bono inmediato en punto.
- **Amarillo/Media:** requiere corrección/acondicionamiento permitido (ej. etiquetas, humedad leve) → se recibe, se registra corrección, planta puede acondicionar.
- **Rojo/Baja:** no incorporar al flujo transformación hasta corregirse; si no aprovechable → rechazo justificado.
- **Separación obligatoria:** `calidad` ≠ `decisión`. Calidad la pone Luz, la verifica Andrea; decisión (aceptar/acondicionar/rechazar) solo Andrea con motivo. Nunca usar “Grado A/B/Rechazado” (terminología prohibida por rúbrica).
- Checklist visible para Hernando en tarjeta física y para Valentina en guía simplificada, pero solo Luz/Andrea lo operan digital.

## 11. No funcionales prototipo

- Offline-first simulado: guardar local + badge “pendiente sync” + botón sincronizar.
- Accesibilidad: tipografía grande, íconos + texto, contraste semáforo no solo color (usa etiqueta texto), botones >44px, voz en ruta.
- Lenguaje simple, sin tecnicismos; CTA cortos y visuales.
- Tiempos demo: cada rol <2 min, total 10 min.
- Datos mock realistas Medellín, sin datos personales reales.

## 12. Integraciones (mock en prototipo, reales en producto)

- Impresora térmica etiquetas QR (mock preview).
- SMS/WhatsApp gateway (mock burbujas SMS).
- API App Centro ↔ ERP planta (mock tabla tránsito + botón “sincronizado ERP”).
- GPS + ETA (mock mapa + hora).
- Futuro: báscula conectada, sensores llenado, visión computadora, IA ruteo.

## 13. Métricas que muestra el tablero (valor Postobón)

- Kg recuperados por región/mes, # recicladores nuevos, volumen adicional.
- Tasa rechazo y reclasificación por centro y motivo.
- Calidad promedio por centro, cumplimiento franjas ruta, participación por territorio/canal.
- Historia lote auditable: quién, cuándo, peso, calidad, fotos, despachos vs recepciones.

## 14. Criterios aceptación (checklist rúbrica Entrega 1)

- [ ] Hernando nunca registra/escanea/usa smartphone en ninguna pantalla.
- [ ] Registro y clasificación solo en App Centro (Luz).
- [ ] SMS + comprobante impreso con mismo ID lote presentes.
- [ ] Pantalla puntos/recompensa Valentina con redención y trazabilidad lote.
- [ ] Interfaces Luz, Carlos, Andrea existen y son distintas.
- [ ] Calidad solo alta/media/baja en todo; rechazo es decisión separada con motivo.
- [ ] Andrea reclasifica una sola vez en demo, con notificación a origen.
- [ ] Storyboards 5×8 viñetas sin repeticiones (referencia, no parte del clicable).
- [ ] Offline, reimpresión etiqueta, recogida adicional por umbral, conciliación despacho vs recepción demostrables.
- [ ] Mismo checklist en centro y planta.

## 15. Supuestos y riesgos

- Se asume conectividad intermitente → offline obligatorio; si demo tiene internet, simular con toggle.
- Riesgo saturación puntos por éxito campaña → prototipo incluye alerta capacidad + recogida adicional.
- Riesgo etiqueta QR ignorada → CTA corto + redes + voceros recicladores.
- Riesgo criterio dispar entre plantas → mismo checklist + capacitación + motivo reclasificación.

## 16. Entregables prototipo Entrega 2

1. Este PRD.
2. Figma / web clicable con 21 pantallas (W1-5, S1-4 mock, C1-6, R1-5, P1-5) + etiqueta QR imprimible.
3. Guion pitch 10 min siguiendo §6 con código `ECO-2026-0847` persistente.
4. Anexo Canvas y correcciones Entrega 1 (ya en informe, no repetir aquí).

---
*Fuente: Rúbrica Entrega 1 Equipo 5 (nota 4.38), informe Proyecto_Catedra_TI 36 págs, y requisitos Entrega 2 Prototipado.*
