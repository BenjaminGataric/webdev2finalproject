"use client";
import { useState } from "react";
import type { Inventory } from "@/data/inventory";
interface ButtonProps {
  inventories: Inventory[];
}
type FilterField = "name" | "category" | "par" | "stock" | "price";

export default function FilterButton({ inventories }: ButtonProps) {
  const [filter, setFilter] = useState<FilterField>("name");

  const buttons: { label: string; filter: FilterField }[] = [
    { label: "Name", filter: "name" },
    { label: "Category", filter: "category" },
    { label: "par", filter: "par" },
    { label: "stock", filter: "stock" },
    { label: "price", filter: "price" },
  ];
  const names = [...new Set(inventories.map((item) => item.name))];
  const categories = [...new Set(inventories.map((item) => item.category))];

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
            {categories.map((par) => (
              <option key={par} value={par}>
                {par}
              </option>
            ))}
          </select>
        )}

        {filter === "stock" && (
          <select defaultValue="">
            <option value="">Stock</option>
            {categories.map((stock) => (
              <option key={stock} value={stock}>
                {stock}
              </option>
            ))}
          </select>
        )}

        {filter === "price" && (
          <select defaultValue="">
            <option value="">Price</option>
            {categories.map((price) => (
              <option key={price} value={price}>
                {price}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
