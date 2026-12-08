import '../styles/hernando-sms.css'

const MESSAGES = [
  {
    id: 'S1',
    label: 'Horario y ruta',
    text: 'EcoRuta: punto Laureles recibe 8-12h, camión llega ~10:40.',
  },
  {
    id: 'S2',
    label: 'Comprobante por SMS',
    text: 'Código ECO-2026-0847, 18.4 kg, calidad alta, 20-oct 10:15, resp. Luz. Este registro protege tu pago.',
  },
  {
    id: 'S3',
    label: 'Pago en punto',
    text: 'Pago base + bono calidad alta acreditado en punto. Gracias, Hernando.',
  },
  {
    id: 'S4',
    label: 'Resumen mensual',
    text: 'Octubre: 96 kg, calidad prom. alta. Te invitamos como vocero de campaña.',
  },
]

const RECEIPT_ROWS = [
  { label: 'Código', value: 'ECO-2026-0847' },
  { label: 'Peso', value: '18.4 kg' },
  { label: 'Calidad', value: 'Alta' },
  { label: 'Fecha', value: '20-oct 10:15' },
  { label: 'Responsable', value: 'Luz' },
]

export function HernandoSMS() {
  return (
    <div class="hs-wrap page-enter">
      <div class="hs-screen">
        <header class="hs-header reveal" style={{ '--d': '0.05s' }}>
          <p class="hs-eyebrow">SMS · CELULAR BÁSICO</p>
          <h1 class="hs-title">Lo que recibe Hernando</h1>
          <p class="hs-subtitle">Sin app, sin escáner, sin datos.</p>
        </header>

        <div class="hs-body">
          <section class="hs-thread reveal" style={{ '--d': '0.1s' }} aria-label="Mensajes SMS que recibe Hernando">
            <div class="hs-thread__head">
              <span class="hs-thread__avatar" aria-hidden="true">E</span>
              <div class="hs-thread__meta">
                <p class="hs-thread__name">EcoRuta</p>
                <p class="hs-thread__info">Celular básico · solo SMS</p>
              </div>
            </div>
            {MESSAGES.map((msg, i) => (
              <article key={msg.id} class="hs-sms reveal" style={{ '--d': `${0.05 + i * 0.1}s` }} aria-label={`${msg.id}: ${msg.label}`}>
                <p class="hs-sms__tag">{msg.id} · {msg.label}</p>
                <p class="hs-sms__text">{msg.text}</p>
              </article>
            ))}
          </section>

          <section class="hs-receipt reveal" style={{ '--d': '0.4s' }} aria-label="Comprobante impreso">
            <div class="hs-receipt__edge" aria-hidden="true"></div>
            <h2 class="hs-receipt__title">Comprobante impreso (gemelo del SMS)</h2>
            <dl class="hs-receipt__rows">
              {RECEIPT_ROWS.map((row) => (
                <div key={row.label} class="hs-receipt__row">
                  <dt class="hs-receipt__label">{row.label}</dt>
                  <dd class="hs-receipt__value">{row.value}</dd>
                </div>
              ))}
            </dl>
            <p class="hs-receipt__note">Este registro protege tu pago.</p>
            <div class="hs-receipt__edge" aria-hidden="true"></div>
          </section>

          <p class="hs-footnote reveal" style={{ '--d': '0.5s' }}>
            Hernando nunca usa app, ni registra, ni escanea. Si no hay señal, Luz entrega el papel y el SMS llega después.
          </p>
        </div>

        <div class="hs-home" aria-hidden="true">
          <div class="hs-home__bar"></div>
        </div>
      </div>
    </div>
  )
}

export default HernandoSMS
