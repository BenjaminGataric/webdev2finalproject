"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import Link from "next/link";
import { Field, FieldLabel } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState, useContext } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { loginSchema, LoginInput } from "@/schema/login";
import { supabase } from "@/app/lib/supabase";
import { AuthContext } from "./AuthProvider";

const errorStyle = "text-sm text-red-900 mb-2";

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
    <div>
      <p>Logged in as {session.user.email}</p>
      <Link href="/">
        <Button className="font-semibold text-slate-700">
          Go to Inventory
        </Button>
      </Link>
    </div>;
  }
  return (
    <form onSubmit={handleSubmit(onLogIn)}>
      <div>
        <Field>
          <FieldLabel htmlFor="textarea-message">Email</FieldLabel>
          <Textarea {...register("email")} />
          {errors.email && <p className={errorStyle}>{errors.email.message}</p>}
        </Field>
      </div>
      <div>
        <Field>
          <FieldLabel htmlFor="textarea-message">Password</FieldLabel>
          <Textarea {...register("password")} />
          {errors.password && (
            <p className={errorStyle}>{errors.password.message}</p>
          )}
        </Field>
      </div>
      <p className={errorStyle}>{serverError}</p>
      <div>
        <Button type="submit">Log In</Button>
      </div>
      <div>
        <Button type="button" onClick={handleSubmit(onSignUp)}>
          Sign Up
        </Button>
      </div>
    </form>
  );
};

export default Login;
