import React from "react";
import PlansSection from "./PlansSection";
import OrderSummary from "./OrderSummary";
import AddOneSection from "./AddOneSection";

function MainContent( {billing , selectedPlanId, setSelectedPlanId }) {
  return (
    <>
      <div className="  grid grid-cols-1 lg:grid-cols-12  ">
        <div className="lg:col-span-8">
          
          <PlansSection billing={billing} selectedPlanId={selectedPlanId} setSelectedPlanId={setSelectedPlanId} />
          <AddOneSection />
        </div>
        <div className="lg:col-span-4 ">
         <OrderSummary/>
        </div>
      </div>
    </>
  );
}

export default MainContent;
