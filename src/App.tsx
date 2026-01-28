import { PageProvider } from './context/PageContext'
import Header from './components/Header/Header'
import Hero from './components/Hero/Hero'
import Features from './components/Features/Features'
import Testimonials from './components/Testimonials/Testimonials'
import Pricing from './components/Pricing/Pricing'
import ContactForm from './components/ContactForm/ContactForm'
import Resources from './components/Resources/Resources'
import ContentBlocks from './components/ContentBlocks/ContentBlocks'
import Footer from './components/Footer/Footer'

// Import page content for ContentBlocks
import pageContent from './data/pageContent.json'

// Get content blocks data from pageContent
const contentBlocksSection = pageContent.sections.find(
  (s) => s.type === 'content-blocks'
)
const contentBlocks = contentBlocksSection?.content?.blocks || []

function App() {
  return (
    <PageProvider>
      <Header />
      <Hero />
      <Features />
      <Testimonials />
      <Pricing />
      <ContactForm />
      <Resources />
      <ContentBlocks blocks={contentBlocks} />
      <Footer />
    </PageProvider>
  )
}

export default App
