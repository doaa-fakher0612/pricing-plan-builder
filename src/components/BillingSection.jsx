import React, { useState } from "react";

function BillingSection() {
  const [billing, setBilling] = useState("yearly");
  return (
    <>
      <div className="bg-white flex w-full lg:w-fit  lg:inline-flex  border border-[#E2E8F0]  rounded-lg p-1  ">
        <button
          onClick={() => {
            setBilling("monthly");
          }}
          className={`flex flex-1 lg:flex-none items-center justify-center rounded-md py-2 px-3 lg:px-5 text-sm font-semibold cursor-pointer 
            ${
              billing === "monthly"
                ? "bg-primary text-white"
                : "bg-transparent text-secondary "
            }`}
        >
          Monthly
        </button>

        <button
          onClick={() => {
            setBilling("yearly");
          }}
          className={`flex flex-1 gap-2  lg:flex-none items-center justify-center rounded-md py-2 px-3 lg:px-5 text-sm font-semibold cursor-pointer 
            ${
              billing === "yearly"
                ? "bg-primary text-white"
                : "bg-transparent text-secondary "
            }`}
        >
          <span> Yearly </span>
          <span
            className={`
               ${
                 billing === "monthly"
                   ? "bg-primary text-white"
                   : "bg-white text-primary "
               }
    
                                rounded-sm font-semibold px-1.5 lg:px-2 lg:py-0.5`}
          >
            <span className="lg:hidden">-17%</span>
            <span className="hidden lg:inline ">Save 17%</span>
          </span>
        </button>
      </div>
    </>
  );
}

export default BillingSection;
