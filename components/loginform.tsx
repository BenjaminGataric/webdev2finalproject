"use client";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldLabel } from "@/components/ui/field";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { registerSchema, RegisterSchema } from "@/schema/userauth";
import { UserAccount } from "@/data/users";

interface UserProps {
  onAdded: (userAccount: UserAccount) => void;
}
const errorStyle = "text-sm text-red-900 mb-2";
const Login = ({ onAdded }: UserProps) => {
  const [serverError, setServerError] = useState("");
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterSchema>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterSchema> = async (data) => {
    setServerError("");
    const response = await fetch("/api/user", {
      method: "GET",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    if (response.ok) {
      const created: UserAccount = await response.json();
      onAdded(created);
    } else {
      setServerError("The server did not respond (" + response.status + ").");
    }
  };
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <div>
        <h1>Log In</h1>
      </div>
      <div>
        <div>
          <Field>
            <FieldLabel htmlFor="textarea-message">Username</FieldLabel>
            <Textarea
              {...register("username")}
              id="textarea-message"
              placeholder="Enter Username"
            />
            {errors.username && (
              <p className={errorStyle}>{errors.username.message}</p>
            )}
          </Field>
        </div>
        <div>
          <Field>
            <FieldLabel htmlFor="textarea-message">Password</FieldLabel>
            <Textarea id="textarea-message" placeholder="Enter Password" />
            {errors.password && (
              <p className={errorStyle}>{errors.password.message}</p>
            )}
          </Field>
        </div>
      </div>
      <div>
        <div>
          <p>{serverError}</p>
          <Button variant="outline" type="submit">
            Sign Up
          </Button>
        </div>
      </div>
    </form>
  );
};

export default Login;
