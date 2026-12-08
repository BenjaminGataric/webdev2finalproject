"use client";

import { useState } from "react";

interface ButtonProps {
  name: string;
  category: string | null;
  par: string | null;
  stock: string | null;
  price: string | null;
}

export default function FilterButton({
  name,
  category,
  par,
  stock,
  price,
}: ButtonProps) {
  const [filter, setFilter] = useState(name);

  const buttons = [
    { label: "Name", filter: name },
    { label: "Category", filter: category },
    { label: "par", filter: par },
    { label: "stock", filter: stock },
    { label: "price", filter: price },
  ];

  return (
    <div>
      <div>
        {buttons.map((button) => (
          <button
            key={button.label}
            type="button"
            onClick={() => button.filter && setFilter(button.filter)}
            disabled={!button.filter}
            title={
              !button.filter ? `${button.label} is unavailable` : undefined
            }
          >
            {button.label}
          </button>
        ))}
      </div>
      {/* <div>
        {filter && (
            
        )}
    </div> */}
    </div>
  );
}
