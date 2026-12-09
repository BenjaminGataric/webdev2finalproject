"use client";
// Search Button WIP
// Ben Gataric
// maps out buttons for the user to press and sort the inventory based on the button they click
// The component uses a const with properties to determine what is being pressed
// When the User clicks a button the dashboard will sort all Inventory items based on what button they press

import { useState } from "react";
import type { Inventory } from "@/data/inventory";
interface ButtonProps {
  inventories: Inventory[];
}
type FilterField = "name" | "category" | "par" | "stock" | "price";

export default function FilterButton({ inventories }: ButtonProps) {
  // Authentication
  const [filter, setFilter] = useState<FilterField>("name");
  // Lables and filter names
  const buttons: { label: string; filter: FilterField }[] = [
    { label: "Name", filter: "name" },
    { label: "Category", filter: "category" },
    { label: "par", filter: "par" },
    { label: "stock", filter: "stock" },
    { label: "price", filter: "price" },
  ];

  //
  const names = [...new Set(inventories.map((item) => item.name))];
  const categories = [...new Set(inventories.map((item) => item.category))];
  const par = [...new Set(inventories.map((item) => item.par))];
  const price = [...new Set(inventories.map((item) => item.price))];
  const stock = [...new Set(inventories.map((item) => item.stock))];
  // Using Filter will provide the list of inventory as listed
  return (
    <div>
      <div>
        {buttons.map(({ label, filter }) => (
          <button key={filter} type="button" onClick={() => setFilter(filter)}>
            {label}
          </button>
        ))}

        {filter === "name" && (
          <select defaultValue="">
            <option value="">name</option>
            {names.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        )}

        {filter === "category" && (
          <select defaultValue="">
            <option value="">category</option>
            {categories.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        )}
        {filter === "par" && (
          <select defaultValue="">
            <option value="">par</option>
            {par.map((par) => (
              <option key={par} value={par}>
                {par}
              </option>
            ))}
          </select>
        )}

        {filter === "stock" && (
          <select defaultValue="">
            <option value="">Stock</option>
            {price.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
        )}

        {filter === "price" && (
          <select defaultValue="">
            <option value="">Price</option>
            {stock.map((stock) => (
              <option key={stock} value={stock}>
                {stock}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
