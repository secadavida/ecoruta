import { useState } from 'preact/hooks'
import '../styles/planta-andrea.css'

const CHECKS = [
  { id: 'limpieza', label: 'Limpieza', origen: true, planta: true },
  { id: 'separacion', label: 'Separación', origen: true, planta: true },
  { id: 'humedad', label: 'Humedad observable', origen: true, planta: false },
  { id: 'compactacion', label: 'Compactación', origen: false, planta: false },
]

export function PlantaAndrea() {
  const [decision, setDecision] = useState('acondicionar')
  const [motivo, setMotivo] = useState('Humedad mayor a la acordada')
  const [notificado, setNotificado] = useState(false)

  return (
    <div class="pa-wrap page-enter">
      <div class="pa-screen">
        <header class="pa-header reveal" style={{ '--d': '0.05s' }}>
          <div class="pa-header__titles">
            <span class="pa-eyebrow">PLANTA</span>
            <h1 class="pa-title">Recepción y calidad</h1>
          </div>
          <span class="pa-avatar" aria-hidden="true">
            <svg viewBox="0 0 19 19" preserveAspectRatio="xMidYMid meet" class="pa-avatar__icon">
              <path
                d="M8.948 1.633q-1.099 .153-1.939 .839-.835 .682-1.215 1.689-.246 .663-.246 1.387 0 .38 .056 .686 .06 .302 .19 .664 .208 .626 .635 1.15 .432 .52 .979 .863 .496 .306 .997 .441 .506 .129 1.095 .129 .306 0 .492-.018 .19-.019 .478-.079 .816-.209 1.498-.756 .686-.552 1.085-1.331 .265-.534 .362-1.197 .037-.19 .037-.552 0-.362-.037-.552-.134-.891-.631-1.633-.491-.742-1.271-1.215-.589-.362-1.331-.497-.209-.037-.617-.046-.408-.009-.617 .028zM9.764 3.191q.552 .037 1.063 .39 .515 .353 .788 .895 .279 .538 .251 1.197-.028 .654-.39 1.169-.209 .32-.515 .561-.301 .237-.626 .367-.264 .079-.39 .106-.12 .028-.445 .028-.325 0-.45-.028-.121-.027-.385-.106-.533-.19-.923-.636-.39-.445-.543-.997-.148-.626 .019-1.234 .171-.608 .617-1.044 .45-.44 1.076-.612 .116-.037 .334-.065 .218-.028 .292-.009zM6.573 11.133q-1.308 .19-2.24 1.122-.743 .743-1.026 1.786-.097 .325-.116 .599-.018 .273-.018 1.113v1.044l.056 .153q.078 .13 .19 .246 .287 .264 .686 .199 .399-.065 .571-.427l.055-.134 .019-1.081q.019-.84 .037-1.048 .019-.209 .098-.474 .19-.514 .635-.923 .445-.408 .997-.561 .209-.056 .729-.074 .524-.019 2.254-.019 1.73 0 2.25 .019 .524 .018 .733 .074 .57 .153 1.025 .585 .459 .426 .626 .974 .079 .227 .088 .44 .01 .209 .028 1.007l.019 1.081 .055 .134q.172 .362 .571 .427 .399 .065 .686-.199 .112-.116 .191-.246l.055-.153v-1.044q0-.84-.018-1.113-.019-.274-.116-.599-.112-.436-.32-.835-.362-.705-1.002-1.224-.636-.524-1.392-.733l-.06-.019q-.228-.079-.399-.097-.209-.019-.761-.019l-2.185-.018q-2.792 0-3.001 .037z"
                fill="#3c5872"
              />
            </svg>
          </span>
        </header>

        <div class="pa-body">
          <section class="pa-card pa-transit reveal" style={{ '--d': '0.1s' }} aria-label="Lotes en tránsito">
            <div class="pa-card__meta">
              <span class="pa-card__eyebrow">EN TRÁNSITO · MOCK API → ERP</span>
              <span class="pa-sync">Sincronizado ERP</span>
            </div>
            <p class="pa-transit__title">12 lotes en camino</p>
            <p class="pa-transit__subtitle">10 Alta · 2 Media</p>
            <div class="pa-semaphore" aria-label="Semáforo de tránsito">
              <span class="pa-pill pa-pill--alta reveal" style={{ '--d': '0.15s' }}>Alta · 10</span>
              <span class="pa-pill pa-pill--media reveal" style={{ '--d': '0.25s' }}>Media · 2</span>
              <span class="pa-pill pa-pill--baja reveal" style={{ '--d': '0.35s' }}>Baja · 0</span>
            </div>
          </section>

          <section class="pa-card reveal" style={{ '--d': '0.2s' }} aria-label="Verificación lote ECO-2026-0847">
            <div class="pa-card__meta">
              <span class="pa-card__eyebrow">VERIFICACIÓN · ECO-2026-0847</span>
              <span class="pa-pill pa-pill--alta pa-pill--sm">Alta origen</span>
            </div>
            <h2 class="pa-card__title">Lote ECO-2026-0847</h2>
            <ul class="pa-history">
              <li class="reveal" style={{ '--d': '0.2s' }}><span>Origen</span><strong>Acopio Laureles</strong></li>
              <li class="reveal" style={{ '--d': '0.3s' }}><span>Peso</span><strong>18.4 kg</strong></li>
              <li class="reveal" style={{ '--d': '0.4s' }}><span>Responsable</span><strong>Luz</strong></li>
              <li class="reveal" style={{ '--d': '0.5s' }}><span>Semáforo origen</span><strong class="pa-history__alta">Alta</strong></li>
            </ul>
            <div class="pa-checks" aria-label="Checklist origen vs planta">
              <div class="pa-checks__head">
                <span></span>
                <span>Origen</span>
                <span>Planta</span>
              </div>
              {CHECKS.map((c) => (
                <div class="pa-checks__row" key={c.id}>
                  <span class="pa-checks__label">{c.label}</span>
                  <span class={`pa-dot${c.origen ? ' pa-dot--ok' : ''}`}>{c.origen ? '✓' : '—'}</span>
                  <span class={`pa-dot${c.planta ? ' pa-dot--ok' : ' pa-dot--fail'}`}>{c.planta ? '✓' : '✕'}</span>
                </div>
              ))}
            </div>
            <p class="pa-note">Calidad y decisión están separadas: la calidad se verifica, la decisión la toma planta con motivo.</p>
          </section>

          <section class="pa-card reveal" style={{ '--d': '0.3s' }} aria-label="Decisión de planta">
            <span class="pa-card__eyebrow">DECISIÓN · SOLO UNA RECLASIFICACIÓN EN LA DEMO</span>
            <h2 class="pa-card__title">Decisión de planta</h2>
            <div class="pa-radios" role="radiogroup" aria-label="Decisión">
              {[
                { id: 'aceptar', label: 'Aceptar' },
                { id: 'acondicionar', label: 'Acondicionar' },
                { id: 'rechazar', label: 'Rechazar' },
              ].map((o) => (
                <label key={o.id} class={`pa-radio${decision === o.id ? ' pa-radio--active' : ''}`}>
                  <input
                    type="radio"
                    name="decision"
                    value={o.id}
                    checked={decision === o.id}
                    onChange={(e) => { setDecision(e.currentTarget.value); setNotificado(false) }}
                  />
                  <span class="pa-radio__dot" aria-hidden="true" />
                  {o.label}
                </label>
              ))}
            </div>
            <label class="pa-field">
              <span class="pa-field__label">Motivo (obligatorio si reclasifica o rechaza)</span>
              <input
                class="pa-field__input"
                type="text"
                value={motivo}
                onInput={(e) => { setMotivo(e.currentTarget.value); setNotificado(false) }}
              />
            </label>
            <button
              type="button"
              class="pa-btn btn-press"
              onClick={() => setNotificado(true)}
            >
              Notificar al centro
            </button>
            {notificado && (
              <p class="pa-result" aria-live="polite">Reclasificado Alta→Media. Motivo enviado a Luz.</p>
            )}
          </section>

          <section class="pa-card pa-board reveal" style={{ '--d': '0.4s' }} aria-label="Tablero planta">
            <span class="pa-card__eyebrow">MINI TABLERO · REGIÓN ESTE MES</span>
            <div class="pa-kpis">
              <div class="pa-kpi reveal" style={{ '--d': '0.4s' }}>
                <span class="pa-kpi__value">8%</span>
                <span class="pa-kpi__label">Tasa rechazo</span>
              </div>
              <div class="pa-kpi reveal" style={{ '--d': '0.5s' }}>
                <span class="pa-kpi__value pa-kpi__value--alta">Alta</span>
                <span class="pa-kpi__label">Calidad promedio</span>
              </div>
              <div class="pa-kpi reveal" style={{ '--d': '0.6s' }}>
                <span class="pa-kpi__value">340 kg</span>
                <span class="pa-kpi__label">Región este mes</span>
              </div>
            </div>
          </section>
        </div>

        <div class="pa-home">
          <span class="pa-home__bar" />
        </div>
      </div>
    </div>
  )
}

export default PlantaAndrea
