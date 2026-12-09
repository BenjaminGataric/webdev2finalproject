"use client";
import { useState, useEffect, type SubmitEvent, useContext } from "react";
import { Inventory } from "@/data/inventory";
import { AuthContext } from "./AuthProvider";
import InventoryForm from "./InventoryForm";
import Link from "next/link";
import SearchBox from "./SearchBox";
import SearchButton, { type FilterField } from "./SearchButton";
const editLabel =
  "w-full rounded-lg border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const editButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-cyan-700 hover:bg-cyan-100 cursor-pointer";
const cancelButton =
  "rounded-lg px-3 py-1 text-sm font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer";

const InventoryCard = () => {
  const { session } = useContext(AuthContext);
  const [inventories, setInventories] = useState<Inventory[]>([]);
  const [searchText, setSearchText] = useState("");
  const [selectedFilter, setSelectedFilter] = useState<{
    field: FilterField;
    value: string;
  } | null>(null);
  const input = searchText.trim().toLowerCase();
  const filteredInventories = inventories.filter((inventory) => {
    const matchesSearch = inventory.name.toLowerCase().includes(input);
    const matchesSelectedFilter =
      !selectedFilter ||
      String(inventory[selectedFilter.field]) === selectedFilter.value;

    return matchesSearch && matchesSelectedFilter;
  });
  const [loading, setLoading] = useState(true);
  const [serverError, setServerError] = useState("");
  const [editingId, setEditingId] = useState<number | null>(null);
  const [editValues, setEditValues] = useState({
    name: "",
    category: "",
    par: "",
    stock: "",
    price: "",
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
      category: String(inventory.category),
      par: String(inventory.par),
      stock: String(inventory.stock),
      price: String(inventory.price),
    });
  };

  const handleChange = async (event: SubmitEvent<HTMLFormElement>) => {
    setServerError("");
    event.preventDefault();
    if (editingId === null) return;
    if (!session) {
      setServerError("Log in to edit inventory.");
      return;
    }

    const response = await fetch(`/api/talks/${editingId}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ` + session.access_token,
      },
      body: JSON.stringify({
        name: editValues.name,
        category: editValues.category,
        par: editValues.par,
        stock: editValues.stock,
        price: editValues.price,
      }),
    });

    if (!response.ok) {
      setServerError(serverError);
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
    setServerError("");
    if (!session) {
      setServerError("Log in to delete inventory.");
      return;
    }
    const response = await fetch("/api/talks/" + id, {
      method: "DELETE",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ` + session.access_token,
      },
    });
    if (response.ok) {
      setInventories(
        inventories.filter((inventories) => inventories.id !== id),
      );
    }
  };

  const loadingText = loading ? "Loading Inventory..." : "";
  return (
    <main className="max-w-5xl mx-auto p-6">
      <section>
        <h2 className="text-2xl font-bold text-[#a46c49] mb-4">
          Liquor Inventory
        </h2>
        <p className="text-sm text-[#a46c49]">{loadingText}</p>
        <SearchBox input={searchText} onInputChange={setSearchText} />
        <SearchButton
          inventories={inventories}
          onFilterChange={(field, value) =>
            setSelectedFilter(value ? { field, value } : null)
          }
        />
        <ul className="grid grid-cols-1 sm:grid-cols-3 lg-grid-cols-3 gap-4">
          {filteredInventories.map((inventories) => (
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
                    value={editValues.category}
                    onChange={(e) =>
                      setEditValues({ ...editValues, category: e.target.value })
                    }
                    placeholder="Category"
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
                      setEditValues({ ...editValues, stock: e.target.value })
                    }
                    placeholder="Stock"
                  />
                  <input
                    className={editLabel}
                    required
                    value={editValues.price}
                    onChange={(e) =>
                      setEditValues({ ...editValues, price: e.target.value })
                    }
                    placeholder="Price"
                  />
                  <button type="submit" className={editButton}>
                    Save
                  </button>
                  <button
                    type="button"
                    onClick={() => setEditingId(null)}
                    className={cancelButton}
                  >
                    Cancel
                  </button>
                  {serverError && (
                    <p role="alert" className="text-rose-600">
                      {serverError}
                    </p>
                  )}
                </form>
              ) : (
                <>
                  <p className="font-semibold text-slate-900">
                    {inventories.name}
                  </p>
                  <p className="text-sm text-slate-500">
                    Category: {inventories.category}
                  </p>
                  <p className="text-sm text-slate-500">
                    Par: {inventories.par}
                  </p>
                  <p className="text-sm text-slate-500">
                    Stock: {inventories.stock}
                  </p>
                  <p className="text-sm text-slate-500">
                    price: ${inventories.price.toFixed(2)}
                  </p>
                  <div>
                    <button
                      type="button"
                      onClick={() => startEditing(inventories)}
                      className={editButton}
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleWithdraw(inventories.id)}
                      className={cancelButton}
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
          <p className="bg-[#a46c49] rounded-lg text-[#e7dfd3] max-w-2xl mt-4 p-2 cursor-pointer w-fit hover:bg-[#e7dfd3] hover:text-[#a46c49] border hover:border-[#a46c49]">
            <Link href="/login">log in</Link> to submit an item
          </p>
        )}
      </section>
    </main>
  );
};

export default InventoryCard;
