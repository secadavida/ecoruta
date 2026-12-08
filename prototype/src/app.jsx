import { useState } from 'preact/hooks'
import Router from 'preact-router'
import Bienvenido from './pages/Bienvenido.jsx'
import { NuevoLote } from './pages/NuevoLote.jsx'
import CalidadBono from './pages/CalidadBono.jsx'
import PuntosAcopio from './pages/PuntosAcopio.jsx'
import MiAporte from './pages/MiAporte.jsx'
import MisLotes from './pages/MisLotes.jsx'
import MiBono from './pages/MiBono.jsx'
import HernandoSMS from './pages/HernandoSMS.jsx'
import RutaCarlos from './pages/RutaCarlos.jsx'
import PlantaAndrea from './pages/PlantaAndrea.jsx'
import ReporteEstado from './pages/ReporteEstado.jsx'
import Perfil from './pages/Perfil.jsx'
import BottomNav from './components/BottomNav.jsx'

export function App() {
  const [url, setUrl] = useState(window.location.pathname)
  return (
    <div>
      <Router onChange={(e) => setUrl(e.url)}>
        <Bienvenido path="/" />
        <NuevoLote path="/reciclador/nuevo" />
        <CalidadBono path="/reciclador/calidad" />
        <MisLotes path="/reciclador/lotes" />
        <MiBono path="/reciclador/bono" />
        <PuntosAcopio path="/ciudadano/puntos" />
        <MiAporte path="/ciudadano/aporte" />
        <Perfil path="/ciudadano/perfil" />
        <ReporteEstado path="/ciudadano/reportar" />
        <HernandoSMS path="/hernando/sms" />
        <RutaCarlos path="/ruta/dia" />
        <PlantaAndrea path="/planta/panel" />
      </Router>
      <BottomNav url={url} />
    </div>
  )
}
