/**
 * File: InventoryForm.tsx
 * Contributors: Devon H.
 * Notes: The inventory form is only visible to the user is logged in and allows logged in users to be able to add items and stock to the inventory list. The form takes inputs such as item name, par, stock and price and returns an error if any of the fields are left null through the inventory schema.
 */

"use client";
import { Inventory } from "@/data/inventory";
import { inventorySchema, InventoryInput } from "@/schema/inventory";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useContext } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { AuthContext } from "./AuthProvider";

interface InventoryProps {
  onAdded: (talk: Inventory) => void;
}

const label = "block text-sm font-medium text-slate-700 mb-1";
const textField =
  "w-full rounded-lg border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const errorText = "text-sm text-rose-600 mt-1";

//Form for inventory. Required approved and active session to register inputs and handles the users register, submit, reset, and calls for the onAdded when a new items is added.
const InventoryForm = ({ onAdded }: InventoryProps) => {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InventoryInput>({
    resolver: zodResolver(inventorySchema),
    defaultValues: {
      name: "",
      par: "",
      stock: "",
      price: "",
    },
  });
  //onSubmit requires the user to have an active sessions ongoing before being able to submit
  //On success, the form allows the user to be able to add a new item to the inventory board for editing and tracking.
  //If the user does not fill out the fields properly, the form will throw the user an error corresponding to the issues.
  const onSubmit: SubmitHandler<InventoryInput> = async (data) => {
    console.log("submid fired", data, "session:", session);
    setServerError("");
    if (!session) {
      return;
    }
    const response = await fetch("/api/talks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: "Bearer " + session.access_token,
      },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      const created: Inventory = await response.json();
      onAdded(created);
      reset();
    } else {
      // setServerError("The server SAID NO (" + response.status + ").");
      const body = await response.json().catch(() => null);
      setServerError(body?.error ?? `The server said no (${response.status}).`);
    }
  };
  return (
    //User form for inventory adding.
    //All fields are required to before being able to submit the form.
    <form
      onSubmit={handleSubmit(onSubmit, (errs) => console.log("invalid", errs))}
      className="bg-white rounded-xl border border-slate-200 p-6"
    >
      <div className="mb-4">
        <label htmlFor={label}>Name</label>
        <input
          {...register("name")}
          placeholder="Enter product name"
          className={textField}
        />
        {errors.name && <p className={errorText}>{errors.name.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor={label}>Category</label>
        <input
          {...register("category")}
          placeholder="Enter Category"
          className={textField}
        />
        {errors.category && (
          <p className={errorText}>{errors.category.message}</p>
        )}
      </div>
      <div className="mb-4">
        <label htmlFor={label}>Par</label>
        <input
          {...register("par")}
          placeholder="Enter Par level"
          className={textField}
        />
        {errors.par && <p className={errorText}>{errors.par.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor={label}>Stock</label>
        <input
          {...register("stock")}
          placeholder="Enter Stock in hand"
          className={textField}
        />
        {errors.stock && <p className={errorText}>{errors.stock.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor={label}>Price</label>
        <input
          {...register("price")}
          placeholder="Enter Price."
          className={textField}
        />

        {errors.price && <p className={errorText}>{errors.price.message}</p>}
      </div>

      <p className="text-sm text-red-900 mb-2">{serverError}</p>
      <button
        type="submit"
        className="w-full rounded-lg bg-blue-600 px-4 py-2 font-semibold text-white hover:bg-blue-000 transition cursor-pointer"
      >
        Add Inventory
      </button>
    </form>
  );
};

export default InventoryForm;
