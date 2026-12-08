"use client";
import { useState, useEffect, type SubmitEvent, useContext } from "react";
import { Inventory } from "@/data/inventory";
import { AuthContext } from "./AuthProvider";
import InventoryForm from "./InventoryForm";
import Link from "next/link";

const editLabel =
  "w-full rounded-lg border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const editButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-100 cursor-pointer";
const cancelButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer";

const InventoryBoard = () => {
  const { session } = useContext(AuthContext);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [loading, setLoading] = useState(true);

  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState({
    name: "",
    par: "",
    stock: "",
  });

  useEffect(() => {
    const loadInventory = async () => {
      setLoading(true);
      const response = await fetch("/api/talks");
      const data: Inventory[] = await response.json();
      setInventories(data);
      setLoading(false);
    };
    loadInventory();
  }, []);

  const handleAdded = (inventory: Inventory) => {
    setInventories([...inventories, inventory]);
  };

  const startEditing = (inventory: Inventory) => {
    setEditingId(inventory.id);
    setEditValues({
      name: String(inventory.name),
      par: String(inventory.par),
      stock: String(inventory.stock),
    });
  };

  const handleChange = async (event: SubmitEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (editingId === null) return;

    const response = await fetch(
      `/api/talks
      ${editingId}`,
      {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: editValues.name,
          par: editValues.par,
          stock: editValues.stock,
        }),
      },
    );

    if (!response.ok) {
      console.error("Could not update Order: ", await response.text());
      return;
    }

    const updated: Inventory = await response.json();
    setInventories((current) =>
      current.map((inventories) =>
        inventories.id === updated.id ? updated : inventories,
      ),
    );
    setEditingId(null);
  };

  const handleWithdraw = async (id: number) => {
    const response = await fetch("/api/talks/" + id, { method: "DELETE" });
    if (response.ok) {
      setInventories(
        inventories.filter((inventories) => inventories.id !== id),
      );
    }
  };

  const loadingText = loading ? "Loading Inventory..." : "";
  return (
    <main className="max-w-5xl mx-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      <section>
        <h2 className="text-2xl font-bold text-[#a46c49] mb-4">
          Liquor Inventory
        </h2>
        <p className="text-sm text-[#a46c49]">{loadingText}</p>
        <ul className="flex flex-col gap-3">
          {inventories.map((inventories) => (
            <li
              key={inventories.id}
              className="bg-white rounded-xl border border-slate-200 p-4"
            >
              {editingId === inventories.id ? (
                <form onSubmit={handleChange} className="flex flex-col gap-2">
                  <input
                    className={editLabel}
                    required
                    value={editValues.name}
                    onChange={(e) =>
                      setEditValues({ ...editValues, name: e.target.value })
                    }
                    placeholder="Liquor Name"
                  />
                  <input
                    className={editLabel}
                    required
                    value={editValues.par}
                    onChange={(e) =>
                      setEditValues({ ...editValues, par: e.target.value })
                    }
                    placeholder="Par"
                  />
                  <input
                    className={editLabel}
                    required
                    value={editValues.stock}
                    onChange={(e) => 
                      setEditValues({...editValues, stock: e.target.value})
                    }
                    placeholder="Stock"
                  />
                  <button type="submit" className={editButton}>
                    Save
                  </button>
                  <button type="button" className={cancelButton}>
                    Cancel
                  </button>
                </form>
              ) : (
                <>
                  <p className="font-semibold text-slate-900">
                    {inventories.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    Par: {inventories.par}
                  </p>
                  <p className="text-sm text-slate-500">
                    Stock: {inventories.stock}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => startEditing(inventories)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-50 cursor:pointer"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWithdraw(inventories.id)}
                      className="rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-50 cursor:pointer"
                    >
                      Delete
                    </button>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </section>
      <section>
        {session ? (
          <InventoryForm onAdded={handleAdded} />
        ) : (
          <p>
            <Link href="/login">log in</Link> to submit an item
          </p>
        )}
      </section>
    </main>
  );
};

export default InventoryBoard;
