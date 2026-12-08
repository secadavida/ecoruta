import { useState } from 'preact/hooks'
import '../styles/mis-lotes.css'
import { route } from 'preact-router'

const LOTES = [
  {
    codigo: 'ECO-2026-0847',
    peso: '18.4 kg',
    calidad: 'Alta → Media',
    calidadTipo: 'media',
    estado: 'En planta',
    estadoTipo: 'planta',
  },
  {
    codigo: 'ECO-2026-0841',
    peso: '12.0 kg',
    calidad: 'Alta',
    calidadTipo: 'alta',
    estado: 'Aceptado',
    estadoTipo: 'aceptado',
  },
  {
    codigo: 'ECO-2026-0839',
    peso: '9.5 kg',
    calidad: 'Media',
    calidadTipo: 'media',
    estado: 'Acondicionado',
    estadoTipo: 'acondicionado',
  },
]

export function MisLotes() {
  const [leida, setLeida] = useState(false)
  const trazabilidad = [
    { h: '10:15', t: 'Registrado por Luz en Acopio Laureles' },
    { h: '11:40', t: 'Despachado: Carlos escaneó la carga' },
    { h: '14:05', t: 'Recibido en planta' },
    { h: '14:20', t: 'Reclasificado a Media: humedad mayor a la acordada' },
  ]
  return (
    <div class="ml-screen page-enter">
      {/* Header */}
      <header class="ml-header reveal" style={{ '--d': '0.05s' }}>
        <div class="ml-titleblock">
          <div class="ml-eyebrow">RECICLADOR</div>
          <h1 class="ml-title">Mis lotes</h1>
        </div>
        <div class="ml-avatar" aria-hidden="true">
          <svg viewBox="0 0 19 19" data-icon-name="user" data-icon-set="lucide" xmlns="http://www.w3.org/2000/svg" class="ml-avatar-icon">
            <path d="M8.948 1.633q-1.099 .153-1.939 .839-.835 .682-1.215 1.689-.246 .663-.246 1.387 0 .38 .056 .686 .06 .302 .19 .664 .208 .626 .635 1.15 .432 .52 .979 .863 .496 .306 .997 .441 .506 .129 1.095 .129 .306 0 .492-.018 .19-.019 .478-.079 .816-.209 1.498-.756 .686-.552 1.085-1.331 .265-.534 .362-1.197 .037-.19 .037-.552 0-.362-.037-.552-.134-.891-.631-1.633-.491-.742-1.271-1.215-.589-.362-1.331-.497-.209-.037-.617-.046-.408-.009-.617 .028zM9.764 3.191q.552 .037 1.063 .39 .515 .353 .788 .895 .279 .538 .251 1.197-.028 .654-.39 1.169-.209 .32-.515 .561-.301 .237-.626 .367-.264 .079-.39 .106-.12 .028-.445 .028-.325 0-.45-.028-.121-.027-.385-.106-.533-.19-.923-.636-.39-.445-.543-.997-.148-.626 .019-1.234 .171-.608 .617-1.044 .45-.44 1.076-.612 .116-.037 .334-.065 .218-.028 .292-.009zM6.573 11.133q-1.308 .19-2.24 1.122-.743 .743-1.026 1.786-.097 .325-.116 .599-.018 .273-.018 1.113v1.044l.056 .153q.078 .13 .19 .246 .287 .264 .686 .199 .399-.065 .571-.427l.055-.134 .019-1.081q.019-.84 .037-1.048 .019-.209 .098-.474 .19-.514 .635-.923 .445-.408 .997-.561 .209-.056 .729-.074 .524-.019 2.254-.019 1.73 0 2.25 .019 .524 .018 .733 .074 .57 .153 1.025 .585 .459 .426 .626 .974 .079 .227 .088 .44 .01 .209 .028 1.007l.019 1.081 .055 .134q.172 .362 .571 .427 .399 .065 .686-.199 .112-.116 .191-.246l.055-.153v-1.044q0-.84-.018-1.113-.019-.274-.116-.599-.112-.436-.32-.835-.362-.705-1.002-1.224-.636-.524-1.392-.733l-.06-.019q-.228-.079-.399-.097-.209-.019-.761-.019l-2.185-.018q-2.792 0-3.001 .037z" fill="#3c5872" />
          </svg>
        </div>
      </header>

      {/* Body */}
      <main class="ml-body">
        {!leida && (
          <section class="ml-card ml-notif reveal" style={{ '--d': '0.05s' }} aria-label="Notificación de planta" aria-live="polite">
            <div class="ml-row-top">
              <span class="ml-code">ECO-2026-0847</span>
              <span class="ml-notif-tag">Planta · hoy 14:20</span>
            </div>
            <p class="ml-notif-title">Reclasificado Alta → Media</p>
            <p class="ml-notif-text">Motivo: humedad mayor a la acordada. Tip: escurrir y secar el PET antes de registrar.</p>
            <button type="button" class="ml-notif-btn btn-press" onClick={() => setLeida(true)}>Marcar como leída</button>
          </section>
        )}
        <section class="ml-list" aria-label="Lotes registrados">
          {LOTES.map((lote, i) => (
            <article key={lote.codigo} class="ml-card reveal" style={{ '--d': `${0.05 + i * 0.05}s` }}>
              <div class="ml-row-top">
                <span class="ml-code">{lote.codigo}</span>
                <span class="ml-weight">{lote.peso}</span>
              </div>
              <div class="ml-row-bottom">
                <span class={`ml-quality ml-quality--${lote.calidadTipo}`}>{lote.calidad}</span>
                <span class="ml-state">
                  <span class={`ml-dot ml-dot--${lote.estadoTipo}`} aria-hidden="true"></span>
                  {lote.estado}
                </span>
              </div>
              {i === 0 && (
                <ol class="ml-timeline" aria-label="Trazabilidad ECO-2026-0847">
                  {trazabilidad.map((e) => (
                    <li key={e.h} class="ml-timeline-row"><span class="ml-timeline-h">{e.h}</span><span>{e.t}</span></li>
                  ))}
                </ol>
              )}
            </article>
          ))}
        </section>

        <p class="ml-footnote reveal" style={{ '--d': '0.20s' }}>El historial completo con fotos lo ves con la encargada del punto.</p>
      </main>
    </div>
  )
}

export default MisLotes
