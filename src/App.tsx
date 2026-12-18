import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { ScrollManager } from '@/components/layout/ScrollManager'
import { Header } from '@/components/layout/Header'
import { Footer } from '@/components/layout/Footer'
import Home from '@/pages/Home'
import Earth from '@/pages/Earth'
import SoilScience from '@/pages/SoilScience'
import Topography from '@/pages/Topography'
import Landforms from '@/pages/Landforms'
import LearningLab from '@/pages/LearningLab'
import Glossary from '@/pages/Glossary'
import References from '@/pages/References'
import NotFound from '@/pages/NotFound'

function skipToMain() {
  window.requestAnimationFrame(() => {
    document.getElementById('main')?.focus({ preventScroll: true })
  })
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollManager />
      <a className="skip-link" href="#main" onClick={skipToMain}>
        Skip to main content
      </a>
      <Header />
      <main id="main" tabIndex={-1} className="outline-none">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/earth" element={<Earth />} />
          <Route path="/soil-science" element={<SoilScience />} />
          <Route path="/topography" element={<Topography />} />
          <Route path="/landforms" element={<Landforms />} />
          <Route path="/learning-lab" element={<LearningLab />} />
          <Route path="/glossary" element={<Glossary />} />
          <Route path="/references" element={<References />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}
