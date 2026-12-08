"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Link from "next/link";
import { Field, FieldLabel } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useContext } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginSchema, LoginInput } from "@/schema/login";
import { supabase } from "@/lib/supabase";
import { AuthContext } from "./AuthProvider";

const errorStyle = "text-sm text-red-900 mb-2";
const labelClass = "block text-sm font-bold text-[#a46c49] mb-1";
const fieldClass = "w-full rounded-lg border border-[#a46c49] px-4 py-2 text-[#a46c49] ";

const Login = () => {
  const { session } = useContext(AuthContext);
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      email: "",
      password: "",
    },
  });

  const onSignUp: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signUp(data);
    if (error) {
      setServerError(error.message);
    }
  };

  const onLogIn: SubmitHandler<LoginInput> = async (data) => {
    setServerError("");
    const { error } = await supabase.auth.signInWithPassword(data);
    if (error) {
      setServerError(error.message);
    }
  };
  if (session) {
    return (
      <div className="bg-[#ede5d8] rounded-xl border border-slate-200 p-6">
        <p className="text-[#a46c49] mb-4">Logged in as {session.user.email}</p>
        <Link href="/" className="font-semibold text-blue-700">Go to inventory</Link>
      </div>
    );
  }
  return (
    <form onSubmit={handleSubmit(onLogIn)}
      className="bg-[#ede5d8] rounded-xl border border-slate-200 p-6"
    >
      <div className="mb-4 max-w-md mx-auto">
        <Field className={fieldClass}>
          <FieldLabel htmlFor="textarea-message" className={labelClass}>Email:</FieldLabel>
          <Input id="email" typeof="email" {...register("email")} />
          {errors.email && <p className={errorStyle}>{errors.email.message}</p>}
        </Field>
      </div>
      <div className="mb-4 max-w-md mx-auto">
        <Field className={fieldClass}>
          <FieldLabel htmlFor="textarea-message" className={labelClass}>Password:</FieldLabel>
          <Input id="password" type="password" {...register("password")} />
          {errors.password && (
            <p className={errorStyle}>{errors.password.message}</p>
          )}
        </Field>
      </div >
      <p className={errorStyle}>{serverError}</p>
      <div className="flex gap-3 mt-2 max-w-md mx-auto">
        <Button type="submit" className="flex-1 rounded-lg bg-[#a46c49] px-4 py-2 font-semibold text-[#e7dfd3] hover:bg-[#e7dfd3] hover:text-[#a46c49] hover:border-[#a46c49] cursor-pointer">Log In</Button>
      </div>
      <div className="flex gap-3 mt-2 max-w-md mx-auto">
        <Button type="button" onClick={handleSubmit(onSignUp)} className="flex-1 rounded-lg border hover:border-[#a46c49] px-4 py-2 font-semibold bg-[#a46c49] text-[#e7dfd3] hover:text-[#a46c49] hover:bg-[#e7dfd3] cursor-pointer">
          Sign Up
        </Button>
      </div>
    </form>
  );
};

export default Login;
