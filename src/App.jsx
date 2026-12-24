import { Routes, Route } from 'react-router-dom'
import Navbar from './components/organisms/Navbar'
import Home from './pages/Home'
import Projects from './pages/Projects'
import Footer from './components/organisms/Footer'
import './styles/templates/App.css'

function App() {
  return (
    <>
      <Navbar />
      <main className="app-main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/proyectos" element={<Projects />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}

export default App


