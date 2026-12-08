import { useState } from 'preact/hooks'
import '../styles/ruta-carlos.css'

const PUNTOS = [
  { id: 0, nombre: 'Acopio Laureles', kg: 70, hora: '10:40' },
  { id: 1, nombre: 'Punto Universidad', kg: 42, hora: '11:15' },
  { id: 2, nombre: 'Colegio San José', kg: 55, hora: '11:50' },
  { id: 3, nombre: 'Tienda Doña Rosa', kg: 18, hora: '12:20' },
]

const CAPACIDAD_MAX = 200

const suma20 = (h) => {
  const [hh, mm] = h.split(':').map(Number)
  const t = hh * 60 + mm + 20
  return `${String(Math.floor(t / 60)).padStart(2, '0')}:${String(t % 60).padStart(2, '0')}`
}

export function RutaCarlos() {
  const [cargados, setCargados] = useState([false, false, false, false])
  const [entregado, setEntregado] = useState(false)
  const [retraso, setRetraso] = useState(false)
  const [cerrado, setCerrado] = useState(false)

  const totalKg = PUNTOS.reduce((acc, p, i) => (cargados[i] ? acc + p.kg : acc), 0)
  const pct = Math.min(100, Math.round((totalKg / CAPACIDAD_MAX) * 100))
  const cargadosCount = cargados.filter(Boolean).length

  const toggleScan = (idx) => {
    setCargados((prev) => prev.map((v, i) => (i === idx ? !v : v)))
  }

  return (
    <div class="rc-screen page-enter">
      {/* Header */}
      <header class="rc-header reveal" style={{ '--d': '0.05s' }}>
        <div class="rc-titleblock">
          <div class="rc-eyebrow">CONDUCTOR</div>
          <h1 class="rc-title">Ruta del día</h1>
          <p class="rc-subtitle">6 puntos ordenados por kg acumulado</p>
        </div>
        <div class="rc-avatar" aria-hidden="true">
          <svg viewBox="0 0 19 19" data-icon-name="user" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-avatar-icon">
            <path d="M8.948 1.633q-1.099 .153-1.939 .839-.835 .682-1.215 1.689-.246 .663-.246 1.387 0 .38 .056 .686 .06 .302 .19 .664 .208 .626 .635 1.15 .432 .52 .979 .863 .496 .306 .997 .441 .506 .129 1.095 .129 .306 0 .492-.018 .19-.019 .478-.079 .816-.209 1.498-.756 .686-.552 1.085-1.331 .265-.534 .362-1.197 .037-.19 .037-.552 0-.362-.037-.552-.134-.891-.631-1.633-.491-.742-1.271-1.215-.589-.362-1.331-.497-.209-.037-.617-.046-.408-.009-.617 .028zM9.764 3.191q.552 .037 1.063 .39 .515 .353 .788 .895 .279 .538 .251 1.197-.028 .654-.39 1.169-.209 .32-.515 .561-.301 .237-.626 .367-.264 .079-.39 .106-.12 .028-.445 .028-.325 0-.45-.028-.121-.027-.385-.106-.533-.19-.923-.636-.39-.445-.543-.997-.148-.626 .019-1.234 .171-.608 .617-1.044 .45-.44 1.076-.612 .116-.037 .334-.065 .218-.028 .292-.009zM6.573 11.133q-1.308 .19-2.24 1.122-.743 .743-1.026 1.786-.097 .325-.116 .599-.018 .273-.018 1.113v1.044l.056 .153q.078 .13 .19 .246 .287 .264 .686 .199 .399-.065 .571-.427l.055-.134 .019-1.081q.019-.84 .037-1.048 .019-.209 .098-.474 .19-.514 .635-.923 .408-.451 .997-.561 .209-.056 .729-.074 .524-.019 2.254-.019 1.73 0 2.25 .019 .524 .018 .733 .074 .57 .153 1.025 .585 .459 .426 .626 .974 .079 .227 .088 .44 .01 .209 .028 1.007l.019 1.081 .055 .134q.172 .362 .571 .427 .399 .065 .686-.199 .112-.116 .191-.246l.055-.153v-1.044q0-.84-.018-1.113-.019-.274-.116-.599-.112-.436-.32-.835-.362-.705-1.002-1.224-.636-.524-1.392-.733l-.06-.019q-.228-.079-.399-.097-.209-.019-.761-.019l-2.185-.018q-2.792 0-3.001 .037z" fill="#3c5872" />
          </svg>
        </div>
      </header>

      {/* Body */}
      <main class="rc-body">
        {/* Capacidad camión */}
        <section class="rc-card rc-capacity reveal" style={{ '--d': '0.1s' }} aria-label="Capacidad del camión">
          <div class="rc-capacity-top">
            <div class="rc-capacity-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24" data-icon-name="truck" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-capacity-svg" fill="none" stroke="#16324e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                <path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2" />
                <path d="M15 18H9" />
                <path d="M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14" />
                <circle cx="17" cy="18" r="2" />
                <circle cx="7" cy="18" r="2" />
              </svg>
            </div>
            <div class="rc-capacity-text">
              <div class="rc-capacity-label">Capacidad camión</div>
              <div class="rc-capacity-value">{totalKg} / {CAPACIDAD_MAX} kg · {cargadosCount}/4 cargados</div>
            </div>
          </div>
          <div class="rc-bar" role="progressbar" aria-valuenow={totalKg} aria-valuemin="0" aria-valuemax={CAPACIDAD_MAX} aria-label="Capacidad del camión">
            <div class="rc-bar-fill" style={{ width: `${pct}%`, transition: 'width .6s ease' }} />
          </div>
          <div class="rc-capacity-pct">{pct}% lleno</div>
        </section>

        {/* Lista de puntos */}
        <section class="rc-card rc-stops reveal" style={{ '--d': '0.2s' }} aria-label="Puntos de la ruta">
          <div class="rc-stops-head">
            <span class="rc-stops-title">Paradas de hoy</span>
            <span class="rc-stops-count">{cargadosCount}/4</span>
          </div>
          <ul class="rc-list">
            {PUNTOS.map((p, i) => (
              <li key={p.id} class={`rc-row reveal${cargados[i] ? ' is-loaded' : ''}`} style={{ '--d': `${0.05 + i * 0.1}s` }}>
                <div class="rc-row-order" aria-hidden="true">{i + 1}</div>
                <div class="rc-row-text">
                  <div class="rc-row-name">{p.nombre}</div>
                  <div class="rc-row-meta">{p.kg} kg · {retraso ? suma20(p.hora) : p.hora}{retraso && ' (+20)'}</div>
                </div>
                <button
                  type="button"
                  class={`rc-scan btn-press${cargados[i] ? ' is-done' : ''}`}
                  onClick={() => toggleScan(i)}
                  aria-pressed={cargados[i]}
                  aria-label={cargados[i] ? `${p.nombre} cargada` : `Escanear ${p.nombre}`}
                >
                  {cargados[i] ? (
                    <svg viewBox="0 0 24 24" data-icon-name="check" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-scan-icon" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M20 6 9 17l-5-5" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 19 19" data-icon-name="scan-line" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-scan-icon" aria-hidden="true">
                      <path d="M3.535 1.633q-.589 .097-1.058 .478-.464 .38-.691 .909l-.019 .018q-.116 .288-.143 .478-.028 .19-.028 1.025v.074q0 .78 0 .942 0 .162 .046 .288 .051 .12 .162 .236 .246 .246 .571 .246 .325 0 .552-.227l.019-.019q.111-.116 .148-.19 .042-.079 .042-.325 .018-.153 .018-.742l.019-1.044 .056-.134q.134-.283 .417-.418l.135-.055 1.043-.019q.589 0 .742-.018 .246 0 .321-.037 .078-.042 .194-.153l.019-.019q.227-.227 .227-.552 0-.325-.227-.552-.098-.093-.227-.172l-.116-.055h-1.026q-1.043 0-1.196 .037zM13.206 1.633q-.25 .079-.394 .287-.139 .209-.139 .455 0 .325 .227 .552l.019 .019q.116 .111 .19 .153 .079 .037 .325 .037 .153 .018 .742 .018l1.044 .019 .134 .055q.283 .135 .418 .418l.055 .134 .019 1.044q0 .589 .018 .742 0 .246 .037 .325 .042 .074 .154 .19l.018 .019q.172 .171 .408 .218 .237 .046 .469-.047 .13-.078 .241-.19 .116-.116 .162-.236 .051-.126 .051-.288 0-.162 0-.942 0-.779-.009-.955-.009-.181-.046-.297-.344-1.104-1.332-1.559-.19-.092-.38-.153-.134-.037-.315-.046-.177-.009-.956-.009-1.085 0-1.16 .037zM5.265 8.758q-.135 .06-.26 .176-.12 .111-.171 .218-.047 .102-.056 .158-.009 .055-.009 .19 0 .209 .055 .343 .153 .283 .441 .399l.13 .037h8.21l.13-.037q.288-.116 .441-.399 .056-.134 .056-.343 0-.135-.01-.19-.009-.056-.046-.153-.06-.112-.186-.223-.12-.116-.236-.162-.112-.051-.645-.051h-3.609-3.59q-.571 .018-.645 .037zM2.24 12.691q-.208 .019-.371 .163-.157 .144-.236 .315-.037 .112-.037 .274 0 .162 0 .942 0 .779 .009 .96 .009 .176 .046 .292 .399 1.313 1.712 1.712 .116 .037 .292 .046 .181 .009 .96 .009 .78 0 .942 0 .163 0 .283-.046 .125-.051 .237-.162 .116-.116 .181-.256 .069-.143 .069-.315 0-.172-.055-.325-.135-.264-.399-.399-.079-.037-.223-.046-.139-.009-.9-.019-.761-.009-.923-.027-.158-.019-.292-.098-.191-.13-.306-.357l-.056-.134-.037-1.823q0-.191-.037-.251-.116-.246-.353-.376-.236-.134-.506-.079zM16.491 12.691q-.246 .038-.436 .228-.112 .116-.154 .204-.037 .083-.037 .311-.018 .171-.018 .76l-.019 1.026-.055 .134q-.116 .227-.307 .357-.134 .079-.296 .098-.158 .018-.919 .019-.761 .009-.9 .019-.144 .009-.223 .046-.264 .135-.399 .399-.056 .153-.056 .325 0 .172 .07 .315 .065 .14 .181 .256 .116 .12 .241 .162 .116 .051 .237 .051 .126 0 .283 0 .162 0 .942 0 .779-.009 .96-.009 .176-.046 .292-.399 1.313-1.712 1.712-.116 .037-.297 .046-.176 .009-.955 .009-.78 0-.942 0-.162 0-.283-.046-.125-.065-.237-.153-.125-.097-.237-.153l-.13-.037h-8.21l-.13 .037q-.209 .065-.309 .227-.1 .157-.132 .329-.032 .167 0 .283 .041 .118 .097 .19 .061 .067 .19 .172 .134 .1 .246 .138 .117 .037 .251 .037h3.609 3.609q.533 0 .645-.051z" fill="currentColor" />
                    </svg>
                  )}
                  <span>{cargados[i] ? 'Cargada ✓' : 'Escanear'}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>

        {/* Aviso ETA */}
        <aside class="rc-notice reveal" style={{ '--d': '0.3s' }} aria-label="Aviso de ETA automática" aria-live="polite">
          <svg viewBox="0 0 24 24" data-icon-name="bell" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-notice-icon" fill="none" stroke="#16324e" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
            <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
          </svg>
          <p class="rc-notice-text">{retraso ? 'Trancón en la autopista: ETA recalculada +20 min y enviada a los centros por SMS/WhatsApp' : 'ETA automática a los centros por SMS/WhatsApp'}</p>
        </aside>
        <button type="button" class="rc-deliver btn-press reveal" style={{ '--d': '0.32s', background: retraso ? '#55677a' : undefined }} onClick={() => setRetraso((v) => !v)} aria-pressed={retraso}>
          <span>{retraso ? 'Quitar trancón (demo)' : 'Simular trancón'}</span>
        </button>

        {/* Entrega en planta */}
        <button type="button" class="rc-deliver btn-press reveal" style={{ '--d': '0.35s' }} onClick={() => setEntregado(true)}>
          <svg viewBox="0 0 24 24" data-icon-name="package-check" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="rc-deliver-icon" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="m16 11 2 2 4-4" />
            <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11" />
          </svg>
          <span>Entregar en planta</span>
        </button>
        {entregado && (
          <p class="rc-remision" role="status">12/12 lotes recibidos, sin papel</p>
        )}
        {entregado && !cerrado && (
          <button type="button" class="rc-deliver btn-press reveal" style={{ '--d': '0.4s' }} onClick={() => setCerrado(true)}>
            <span>Cerrar turno</span>
          </button>
        )}
        {cerrado && (
          <section class="rc-card reveal" style={{ '--d': '0.4s' }} aria-label="Resumen del turno" aria-live="polite">
            <p class="rc-notice-text" style={{ margin: 0 }}>
              Turno cerrado: {cargadosCount}/4 paradas · {totalKg} kg · remisión 12/12 · Incidencias: {retraso ? '1 (trancón, ETA reenviada)' : 'ninguna'}
            </p>
          </section>
        )}
      </main>

      {/* Home indicator */}
      <div class="rc-home-area" aria-hidden="true">
        <div class="rc-home-indicator" />
      </div>
    </div>
  )
}

export default RutaCarlos
