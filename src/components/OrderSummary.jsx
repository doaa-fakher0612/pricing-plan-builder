import React from "react";
import arrow from "../assets/arrow.svg";
import { data } from "../pricingData";

function OrderSummary({ billing, selectedPlanId, selectedOnes }) {
  const selectedPlan = data.plans.find((plan) => plan.id === selectedPlanId);
  const selectedAddons = data.addons.filter((addon) =>
    selectedOnes.includes(addon.id),
  );

  let addOnesPrice = 0;

  {
    selectedAddons.forEach((addon) => {
      const price =
        billing === "yearly" ? addon.yearlyPrice : addon.monthlyPrice;
      addOnesPrice = addOnesPrice + Number(price);
    });
  }

  const planPrice =
    billing === "yearly" ? selectedPlan.yearlyPrice : selectedPlan.monthlyPrice;
  const total = Number(planPrice) + addOnesPrice;

  return (
    <div
      id="ordersum"
      className="p-4 md:p-5 lg:p-6 border border-[#E2E8F0] rounded-xl bg-white shadow-sm md:last:col-span-2 lg:last:col-span-1 relative flex flex-col gap-4"
    >
      <h2 className="border-b border-[#E2E8F0] font-bold text-lg text-[#0F172A] pb-3">
        Order Summary
      </h2>

      <div id="selectedPlan" className="flex flex-col gap-1">
        <div className="flex justify-between items-center gap-2">
          <p className="font-semibold text-[15px] text-[#0F172A]">
            {selectedPlan.name} Plan
          </p>
          <p className="font-semibold text-[15px] text-[#0F172A] whitespace-nowrap">
            $
            {billing === "yearly"
              ? selectedPlan.yearlyPrice
              : selectedPlan.monthlyPrice}
            {billing === "yearly" ? "/yr" : "/mo"}
          </p>
        </div>
        <p className="capitalize text-sm text-secondary">{billing} Billing</p>
      </div>

      <div id="selecttedAdds" className="flex flex-col gap-2.5 pt-2">
        <div className="text-xs font-semibold tracking-wider uppercase text-secondary mb-0.5">
          SELECTED ADD-ONS
        </div>
        {selectedAddons.map((addon) => (
          <div
            key={addon.id}
            className="flex justify-between items-center gap-2 text-sm text-[#0F172A]"
          >
            <span>{addon.name}</span>
            <span className="whitespace-nowrap">
              {billing === "yearly"
                ? `$${addon.yearlyPrice}/yr`
                : `$${addon.monthlyPrice}/mo`}
            </span>
          </div>
        ))}
      </div>

      <div
        id="prices"
        className="border-y border-[#E2E8F0] py-4 flex flex-col gap-2.5"
      >
        <div id="plan" className="flex justify-between items-center text-sm">
          <p className="text-secondary">Base Plan</p>
          <p className="font-semibold text-[#0F172A]">
            {billing === "yearly"
              ? `$${selectedPlan.yearlyPrice}/yr`
              : `$${selectedPlan.monthlyPrice}/mo`}
          </p>
        </div>
        <div id="addone" className="flex justify-between items-center text-sm">
          <p className="text-secondary">Add-ons</p>
          <p className="font-semibold text-[#0F172A]">
            {billing === "yearly" ? `$${addOnesPrice}/yr` : `$${addOnesPrice}/mo`}
          </p>
        </div>
      </div>

      <div className="flex justify-between items-center pt-1">
        <p className="font-bold text-base text-[#0F172A]">Final total</p>
        <div className="flex items-baseline gap-1">
          <span className="text-[28px] md:text-3xl font-bold leading-none text-primary">
            ${total}
          </span>
          <span className="text-xs text-secondary">
            {billing === "yearly" ? "/yr" : "/mo"}
          </span>
        </div>
      </div>

      <button
        onClick={() => {}}
        className="flex items-center justify-center gap-2 cursor-pointer border border-primary rounded-lg py-3 px-4 mt-1 w-full text-sm md:text-[15px] text-white font-semibold bg-primary hover:opacity-90 transition"
      >
        <a href="planConfirmaion.jsx"/>
        <p>Continue with this plan</p>
        <img src={arrow} alt="" className="w-4 h-4" />
      </button>
    </div>
  );
}

export default OrderSummary;
