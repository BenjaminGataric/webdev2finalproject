"use client";

import { Field } from "@base-ui/react/field";
import { useState } from "react";
import { Label } from "./ui/label";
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
  // const categories = [...new Set(inventories.map((item) => item.category))];
  const name = [...new Set(inventories.map((item) => item.name))];
  // const categories = [...new Set(inventories.map((item) => item.category))];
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
            <option value="">Sorted by Name</option>
            {name.map((name) => (
              <option key={name} value={name}>
                {name}
              </option>
            ))}
          </select>
        )}
      </div>
    </div>
  );
}
