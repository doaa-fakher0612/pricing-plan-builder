import React from "react";

function AddOneCard({
  id,
  name,
  description,
  monthlyPrice,
  yearlyPrice,
  billing,
  selectedOnes,
  setSelectedOnes,
}) {
  console.log(name, selectedOnes);
  const isSelected = selectedOnes.includes(id);

  const handleToggle = () => {
    setSelectedOnes((prev) => {
      if (prev.includes(id)) {
        return prev.filter((itemId) => itemId !== id);
      }

      return [...prev, id];
    });
  };

  return (
    <div id = "card"
      className={`flex items-center  gap-3 p-3.5 rounded border-2  
        ${isSelected ? "bg-[#EFF6FF] border-primary" : "bg-transparent border-[#E2E8F0]"}`}
    >
      <button
        onClick={() => {
          handleToggle();
        }}
        className={`border-2 w-5 h-5 rounded cursor-pointer ${
          isSelected ? "bg-primary border-primary" : "bg-white border-secondary"
        }`}
      ></button>

      <div id="addDetails" className={`flex flex-col w-full`}>
        <div id="name&price" className={`flex items-center justify-between`}>
          <p
            id="name"
            className="text-sm md:text-base font-bold text-[#0F172A] "
          >
            {name}
          </p>
          <p id="price" className={`text-sm md:text-base font-bold ${isSelected? "text-primary" : "text-[#0F172A]"}`}>
           $ {billing === "yearly" ? `${yearlyPrice}/yr` : `${monthlyPrice}/mo`}
          </p>
        </div>

        <p id="desc" className=" text-xs md:text-sm text-secondary font-normal">
          {description}
        </p>
      </div>
    </div>
  );
}

export default AddOneCard;
