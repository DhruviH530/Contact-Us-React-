import './App.css'
import ContactForm from './components/ContactForm'
import ContactHeader from './components/ContactHeader'
import Navbar from './components/Navbar'

function App() {

  return (
    <div>
     <Navbar/>
     <main className='main-container'>
      <ContactHeader/>
     <ContactForm/>
     </main>
    </div>
  )
}

export default App
