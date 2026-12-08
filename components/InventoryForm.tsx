"use client";
import { Inventory } from "@/data/inventory";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { inventorySchema, InventoryInput } from "@/schema/inventory";

interface InventoryProps {
    onAdded: (talk: Inventory) => void;
}
const label = "block text-sm font-medium text-slate-700 mb-1";
const textField = "w-full rounded-lg border border-slate-300 px-4 py-2 my-3 text-slate-900 focus:border-cyan-500 focus:outline-none";
const errorText = "text-sm text-rose-600 mt-1";

const InventoryForm = ({onAdded}: InventoryProps) => {
    const [serverError, setServerError] = useState("");
    const {
        register,
        handleSubmit,
        reset,
        formState: {errors},
    } = useForm<InventoryInput>({
        resolver: zodResolver(inventorySchema),
        defaultValues: {
            name: "",
            par: 0,
            stock: 0,
        },
    });

    const onSubmit: SubmitHandler<InventoryInput> = async (data) => {
        setServerError("");
        const response = await fetch("", {
            method: "POST",
            headers: {"Content-Type": "application/json"},
            body: JSON.stringify(data),
        });

        if (response.ok) {
            const created: Inventory = await response.json();
            onAdded(created);
            reset();
        } else {
            setServerError("The server SAID NO (" + response.status + ").");
        }
        
    };
    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="bg-white rounded-xl border bborder-slate-200 p-6"
        >
            <div className="mb-4">
                <label htmlFor={label}>Name</label>
                <input {...register("name")} className={textField}/>
                {errors.name && <p className={errorText}>{errors.name.message}</p>}
            </div>
            <div className="mb-4">
                <label htmlFor={label}>Par</label>
                <input {...register("par")} className={textField}/>
                {errors.par && <p className={errorText}>{errors.par.message}</p>}
            </div>
            <div className="mb-4">
                <label htmlFor={label}>Stock</label>
                <input {...register("stock")} className={textField}/>
                {errors.stock && <p className={errorText}>{errors.stock.message}</p>}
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