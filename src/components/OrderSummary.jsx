import React from "react";
import arrow from "../assets/arrow.svg"

function OrderSummary() {
  return (
    <div id = "ordersum"
      className={` p-4 md:p-5 lg:p-6 border-2   rounded-lg  md:last:col-span-2 lg:last:col-span-1
                       relative flex flex-col justify-between gap-0.5 border-[#E2E8F0] `}
    >




      {/* <button
        onClick={()=>{}}
        className={` border-2 cursor-pointer border-primary rounded-lg p-2.5 w-full text-white font-semibold bg-primary`}
      >
       <p>Continue with this plan</p> 
        <img src={arrow} />
      </button> */}
    </div>
  );
}

export default OrderSummary;
