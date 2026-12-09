"use client";
// Search Button WIP
// Ben Gataric
// maps out buttons for the user to press and sort the inventory based on the button they click
// The component uses a const with properties to determine what is being pressed
// When the User clicks a button the dashboard will sort all Inventory items based on what button they press

import { useState } from "react";
import type { Inventory } from "@/data/inventory";

export type FilterField = "name" | "category" | "par" | "stock" | "price";
interface ButtonProps {
  inventories: Inventory[];
  onFilterChange: (field: FilterField, value: string) => void;
}

export default function FilterButton({
  inventories,
  onFilterChange,
}: ButtonProps) {
  const [filter, setFilter] = useState<FilterField>("name");
  const [selectedValue, setSelectedValue] = useState("");
  // Button Definitions
  const buttons: { label: string; filter: FilterField }[] = [
    { label: "Name", filter: "name" },
    { label: "Category", filter: "category" },
    { label: "Par", filter: "par" },
    { label: "Stock", filter: "stock" },
    { label: "Price", filter: "price" },
  ];
  // Handler for drop down change
  const handleFieldChange = (field: FilterField) => {
    setFilter(field);
    setSelectedValue("");
    onFilterChange(field, "");
  };
  // Handler for Options change
  const handleValueChange = (value: string) => {
    setSelectedValue(value);
    onFilterChange(filter, value);
  };
  // Dropdown Options: Removes duplicate items
  const options: Record<FilterField, string[]> = {
    name: [...new Set(inventories.map((item) => item.name))],
    category: [...new Set(inventories.map((item) => item.category))],
    par: [...new Set(inventories.map((item) => String(item.par)))],
    stock: [...new Set(inventories.map((item) => String(item.stock)))],
    price: [...new Set(inventories.map((item) => String(item.price)))],
  };

  return (
    <div>
      <div>
        {buttons.map(({ label, filter }) => (
          <button
            className="bg-[#a46c49] rounded-lg text-[#e7dfd3] max-w-xl mt-4 p-1 cursor-pointer w-fit hover:bg-[#e7dfd3] hover:text-[#a46c49] border hover:border-[#a46c49]"
            key={filter}
            type="button"
            onClick={() => handleFieldChange(filter)}
          >
            {label}
          </button>
        ))}

        <select
          value={selectedValue}
          onChange={(event) => handleValueChange(event.target.value)}
        >
          <option value="">All {filter}</option>
          {options[filter].map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}
