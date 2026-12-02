import BookingSection from './components/BookingSection'
import ChatReceptionist from './components/ChatReceptionist'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ServicesAndHours from './components/ServicesAndHours'

function App() {
  return (
    <>
      <Navbar />
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <ServicesAndHours />
        <ChatReceptionist />
        <BookingSection />
      </main>
    </>
  )
}

export default App
