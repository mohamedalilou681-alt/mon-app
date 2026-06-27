import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'
import Accueil from './Accueil'
import APropos from './APropos'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Accueil</Link>
        {" | "}
        <Link to="/apropos">À propos</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Accueil />} />
        <Route path="/apropos" element={<APropos />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App