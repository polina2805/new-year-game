import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from 'react-router-dom'

import Loading from './pages/Loading/Loading'
import Login from './pages/Login/Login'
import Character from './pages/Character/Character'
import WorldMap from './pages/WorldMap/WorldMap'
import Missions from './pages/Missions/Missions'
import Garage from './pages/Garage/Garage'
import Companion from './pages/Companion/Companion'
import Finale from './pages/Finale/Finale'
import Birthday from './chapters/birthday/Birthday'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Loading />} />
        <Route path="/login" element={<Login />} />
        <Route path="/character" element={<Character />} />
        <Route path="/world" element={<WorldMap />} />
        <Route path="/missions" element={<Missions />} />
        <Route path="/garage" element={<Garage />} />
        <Route path="/companion" element={<Companion />} />
        <Route path="/finale" element={<Finale />} />
        <Route path="/chapter-2" element={<Birthday />} />

        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App