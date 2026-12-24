import '../styles/pages/Home.css'
import TechCarousel from '../components/organisms/TechCarousel'

function Home() {
  return (
    <>
      <section id="inicio" className="home-hero">
        <h1 className="home-hero__title">Hola, Soy Benjamín</h1>
      </section>
      <TechCarousel />
    </>
  )
}

export default Home