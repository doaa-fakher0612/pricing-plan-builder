import { use, useState } from 'react'

import './App.css'
import Header from './components/Header'
import BillingSection from './components/BillingSection'
import PlanCard from './components/PlanCard'
import MainContent from './components/MainContent'

function App() {
   const [billing, setBilling] = useState("yearly");
   const [selectedPlanId, setSelectedPlanId] = useState("professional");
   const [selectedOnes, setSelectedOnes] = useState([]);

  
   return (
    <div className=' flex flex-col p-6 md:p-8 lg:p-12 gap-5 md:gap-6 lg:gap-8 bg-default-bg'>
     <Header/>
     <BillingSection billing={billing} setBilling={setBilling}/>
     <MainContent billing={billing} 
     selectedPlanId ={selectedPlanId} setSelectedPlanId={setSelectedPlanId}
     selectedOnes = {selectedOnes} setSelectedOnes ={setSelectedOnes}/>
    </div>
  )
}

export default App
