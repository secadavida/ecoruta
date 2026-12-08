import { useState } from 'preact/hooks'
import '../styles/mi-aporte.css'
import { route } from 'preact-router'

export function MiAporte() {
  const [redeemed, setRedeemed] = useState(false)

  return (
    <div class="ma-wrap page-enter">
      <div class="ma-phone">

        <div class="ma-header reveal" style={{ '--d': '0.05s' }}>
          <div class="ma-titleblock">
            <div class="ma-eyebrow">CIUDADANO</div>
            <div class="ma-title">Mi aporte</div>
          </div>
          <div class="ma-avatar">
            <svg viewBox="0 0 19 19" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
              <path d="M8.948 1.633q-1.099 .153-1.939 .839-.835 .682-1.215 1.689-.246 .663-.246 .663-.246 1.387 0 .38 .037 .686 .06 .302 .19 .664 .208 .626 .635 1.15 .432 .52 .979 .863 .496 .306 .997 .441 .506 .129 1.095 .129 .306 0 .492-.018 .19-.019 .478-.079 .816-.209 1.498-.756 .686-.552 1.085-1.331 .265-.534 .362-1.197 .037-.19 .037-.552 0-.362-.037-.552-.134-.891-.631-1.633-.491-.742-1.271-1.215-.589-.362-1.331-.497-.209-.037-.617-.046-.408-.009-.617 .028zM9.764 3.191q.552 .037 1.063 .39 .515 .353 .788 .895 .279 .538 .251 1.197-.028 .654-.39 1.169-.209 .32-.515 .561-.301 .237-.626 .367-.264 .079-.39 .106-.12 .028-.445 .028-.325 0-.45-.028-.121-.027-.385-.106-.533-.19-.923-.636-.39-.445-.543-.997-.148-.626 .019-1.234 .171-.608 .617-1.044 .45-.44 1.076-.612 .116-.037 .334-.065 .218-.028 .292-.009zM6.573 11.133q-1.308 .19-2.24 1.122-.743 .743-1.026 1.786-.097 .325-.116 .599-.018 .273-.018 1.113v1.044l.056 .153q.078 .13 .19 .246 .287 .264 .686 .199 .399-.065 .571-.427l.055-.134 .019-1.081q.019-.84 .037-1.048 .019-.209 .098-.474 .19-.514 .635-.923 .445-.408 .997-.561 .209-.056 .729-.074 .524-.019 2.254-.019 1.73 0 2.25 .019 .524 .018 .733 .074 .57 .153 1.025 .585 .459 .426 .626 .974 .079 .227 .088 .44 .01 .209 .028 1.007l.019 1.081 .055 .134q.172 .362 .571 .427 .399 .065 .686-.199 .112-.116 .191-.246l.055-.153v-1.044q0-.84-.018-1.113-.019-.274-.116-.599-.112-.436-.32-.835-.362-.705-1.002-1.224-.636-.524-1.392-.733l-.06-.019q-.228-.079-.399-.097-.209-.019-.761-.019l-2.185-.018q-2.792 0-3.001 .037z" fill="#3c5872" />
            </svg>
          </div>
        </div>

        <div class="ma-body">
          <div class="ma-card card-tap reveal" style={{ '--d': '0.1s' }}>
            <div class="ma-card-label">TRAZABILIDAD DE TU LOTE</div>
            <div class="ma-card-title">Tu entrega va en el lote ECO-2026-0847</div>
            <div class="ma-status-pill">
              <span class="ma-status-dot" />
              <span class="ma-status-text">Recibido en planta</span>
            </div>
            <div class="ma-timeline">
              <div class="ma-step reveal" style={{ '--d': '0.15s' }}>
                <div class="ma-check">
                  <svg viewBox="0 0 12 12" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 3.2 4.8 8.9 1.5 5.6l1.1-1.1 2.2 2.2 4.6-4.6z" fill="#fff" />
                  </svg>
                </div>
                <div class="ma-step-text">Registrado en acopio</div>
              </div>
              <div class="ma-line" />
              <div class="ma-step reveal" style={{ '--d': '0.2s' }}>
                <div class="ma-check">
                  <svg viewBox="0 0 12 12" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 3.2 4.8 8.9 1.5 5.6l1.1-1.1 2.2 2.2 4.6-4.6z" fill="#fff" />
                  </svg>
                </div>
                <div class="ma-step-text">Despachado con Carlos</div>
              </div>
              <div class="ma-line" />
              <div class="ma-step reveal" style={{ '--d': '0.25s' }}>
                <div class="ma-check">
                  <svg viewBox="0 0 12 12" preserveAspectRatio="xMidYMid meet" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.5 3.2 4.8 8.9 1.5 5.6l1.1-1.1 2.2 2.2 4.6-4.6z" fill="#fff" />
                  </svg>
                </div>
                <div class="ma-step-text">Recibido en planta</div>
              </div>
            </div>
          </div>

          <div class="ma-card card-tap reveal" style={{ '--d': '0.2s' }}>
            <div class="ma-card-label">TUS PUNTOS</div>
            <div class="ma-card-title">Llevas 25 botellas este mes</div>
            <div class="ma-points-row reveal" style={{ '--d': '0.25s', transition: 'width .6s ease' }}>
              <div class="ma-points-badge">120</div>
              <div class="ma-points-sub">puntos acumulados</div>
            </div>
            {!redeemed ? (
              <button type="button" class="ma-cta btn-press" onClick={() => setRedeemed(true)}>
                <span class="ma-cta-label">Redimir descuento</span>
              </button>
            ) : (
              <div class="ma-redeem reveal" style={{ '--d': '0.05s' }}>
                <div class="ma-redeem-code">ECO-25</div>
                <div class="ma-redeem-note">Muéstralo en un comercio aliado</div>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  )
}

export default MiAporte
