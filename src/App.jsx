import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Education from './components/Education'
import Contact from './components/Contact'
import Footer from './components/Footer'
import GalleryModal from './components/GalleryModal'

function App() {
  const [galleryData, setGalleryData] = useState(null)

  const openGallery = (galleryName, title, photos) => {
    setGalleryData({ galleryName, title, photos })
  }

  const closeGallery = () => {
    setGalleryData(null)
  }

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Experience openGallery={openGallery} />
      <Projects />
      <Education openGallery={openGallery} />
      <Contact />
      <Footer />
      {galleryData && (
        <GalleryModal
          title={galleryData.title}
          photos={galleryData.photos}
          onClose={closeGallery}
        />
      )}
    </div>
  )
}

export default App
