import React from "react";
import PlansSection from "./PlansSection";
import OrderSummary from "./OrderSummary";
import AddOneSection from "./AddOneSection";

function MainContent( {billing , selectedPlanId, setSelectedPlanId,selectedOnes, setSelectedOnes  }) {
  return (
    <>
      <section className="  grid grid-cols-1 lg:grid-cols-12  gap-3 md:gap-8 lg:gap-10">
        <div id="left" className="lg:col-span-8 lg:gap-10">
          
          <PlansSection billing={billing} selectedPlanId={selectedPlanId} setSelectedPlanId={setSelectedPlanId} />
          <AddOneSection billing={billing}   selectedOnes={selectedOnes} setSelectedOnes={setSelectedOnes} />
        </div>
        <div id="right" className="lg:col-span-4  ">
         <OrderSummary billing={billing} selectedPlanId={selectedPlanId}  selectedOnes={selectedOnes} />
        </div>
      </section>
    </>
  );
}

export default MainContent;
