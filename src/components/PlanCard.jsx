import React, { useState } from "react";
import Done from "../assets/dn.svg";

function PlanCard({
  id,
  name,
  billing,
  selectedPlanId,
  setSelectedPlanId,
  description,
  monthlyPrice,
  yearlyPrice,
  features,
  recommended,
}) {
  const isSelected = selectedPlanId === id;
  //   console.log(name, monthlyPrice);
  console.log("id: " + id + "\n" + "selectedPlanId : " + selectedPlanId);
  return (
    <div
      className={` p-4 md:p-5 lg:p-6 border-2   rounded-lg  md:last:col-span-2 lg:last:col-span-1
                   relative flex flex-col justify-between gap-0.5 ${isSelected ? "border-primary" : "border-[#E2E8F0]"} `}
    >
      {recommended && (
        <span className="absolute top-0 right-4 -translate-y-1/2 bg-[#F59E0B] text-white text-[11px] font-bold uppercase tracking-wide px-2.5 py-1 rounded">
          Recommended
        </span>
      )}

      <div className="flex flex-col gap-1 pb-4 ">
        <h4 className="font-bold text-[#0F172A] text-lg">{name}</h4>
        <p className="text-secondary text-xs md:text-sm ">{description}</p>
        <div id="price" className="flex flex-col py-3  ">
          <span className="text-2xl lg:text-3xl text-[#0F172A] font-bold">
            ${monthlyPrice}{" "}
            <span className="text-secondary text-xs md:text-sm font-normal">
              /mo
            </span>
          </span>
          <span
            className={` ${billing === "monthly" ? "hidden" : "text-xs md:text-sm font-normal"} ${recommended ? "text-primary" : "text-secondary"}`}
          >
            {" "}
            Billed annually (${yearlyPrice}/yr){" "}
          </span>
        </div>

        <div
          id="features"
          className=" border-t-2 border-[#E2E8F0] pt-3 gap-2  "
        >
          {features.map((feature) => (
            <div className="flex gap-2">
              <img src={Done} />
              <span>{feature}</span>
            </div>
          ))}
        </div>
      </div>

      <button
        onClick={() => setSelectedPlanId(isSelected ? null : id)}
        className={` border-2 cursor-pointer border-primary rounded-lg p-2.5 w-full text-primary font-semibold ${isSelected ? "bg-primary text-white" : "bg-white text-primary"}`}
      >
        {isSelected ? "Selected Plan" : `Select ${name}`}
      </button>
    </div>
  );
}

export default PlanCard;
