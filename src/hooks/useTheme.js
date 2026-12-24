import { Routes, Route } from 'react-router-dom'
import Navbar from '@/components/organisms/Navbar/Navbar'
import Home from '@/pages/Home'

function App() {
  return (
    <>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-10">
        <Routes>
          <Route path="/" element={<Home />} />
          {/* <Route path="/sobre-mi" element={<About />} /> */}
          {/* <Route path="/proyectos" element={<Projects />} /> */}
          {/* <Route path="/contacto" element={<Contact />} /> */}
        </Routes>
      </main>
    </>
  )
}

export default App