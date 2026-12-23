import { useState } from 'react'

import './App.css'
import Header from './components/Header'
import BillingSection from './components/BillingSection'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className=' flex flex-col p-6 md:p-8 lg:p-12 gap-5 md:gap-6 lg:gap-8 bg-default-bg'>
     <Header/>
     <BillingSection/>
    </div>
  )
}

export default App
