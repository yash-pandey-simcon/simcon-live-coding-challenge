import { PageProvider } from './context/PageContext'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import Testimonials from './components/Testimonials/Testimonials'
import Pricing from './components/Pricing/Pricing'
import ContactForm from './components/ContactForm/ContactForm'
import Footer from './components/Footer/Footer'

// PROBLEM #3: Content Architecture - Sections are hardcoded in the component tree
// Issue: The order and presence of sections is determined by code, not data
// CMS Thinking: Section order should be driven by pageContent.json data
// This makes it difficult for editors to reorder sections without developer help

function App() {
  return (
    <PageProvider>
      {/* Hardcoded section order - PROBLEM! */}
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <ContactForm />
      <Footer />
    </PageProvider>
  )
}

export default App
