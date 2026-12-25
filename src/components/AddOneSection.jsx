import React from "react";
import {data} from "../pricingData"
import AddOneCard from "./AddOneCard";

function AddOneSection({billing, selectedOnes, setSelectedOnes}) {
  return (
    <section className="pt-3 g-3">
      <div className="flex justify-between">
        <p className="font-bold text-lg ">Available Add-ons</p>
        <span className="text-secondary text-xs md:text-sm"> 
          {selectedOnes.length} <span className="hidden md:inline lg:hidden"> of {data.addons.length}</span> Selected
          
        </span>
      </div>

      <div className="grid gap-3 grid-cols-1 lg:grid-cols-2 ">
        {
          data.addons.map((addone) => (
            <AddOneCard  className="lg:col-span-2 col-span-1"
            key = {addone.id}
            id = {addone.id}
            name = {addone.name}
            description = {addone.description}
            monthlyPrice ={addone.monthlyPrice}
            yearlyPrice = {addone.yearlyPrice}
            billing={billing}
            selectedOnes = {selectedOnes}
            setSelectedOnes = {setSelectedOnes}
            />
          ))
        }
      </div>
    </section>
  );
}

export default AddOneSection;
