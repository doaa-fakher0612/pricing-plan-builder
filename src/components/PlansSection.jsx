import React, { useState } from "react";
import PlanCard from "./PlanCard";
import {data} from "../pricingData";

function PlansSection({billing, selectedPlanId ,setSelectedPlanId}) {

   

  return (
    <section id="plansSection" className="flex flex-col gap-3 grid-cols-1 ">
      <p className="font-bold text-lg ">Plans</p>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3  gap-4 lg:gap-5">
        {data.plans.map((plan) => (
          <PlanCard
            key={plan.id}
            id ={plan.id}
            billing={billing}
            selectedPlanId={selectedPlanId}
            setSelectedPlanId={setSelectedPlanId}
            name={plan.name}
            description={plan.description}
            monthlyPrice={plan.monthlyPrice}
            yearlyPrice={plan.yearlyPrice}
            features={plan.features}
            recommended={plan.recommended}
          />
        ))}
      </div>
    </section>
  );
}

export default PlansSection;
