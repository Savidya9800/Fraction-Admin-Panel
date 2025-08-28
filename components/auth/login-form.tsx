"use client";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { useLoginStore } from "@/hooks/users/useLoginStore";

const loginSchema = z.object({
  email: z.string().email({ message: "Invalid email address" }),
  password: z.string().min(6, { message: "Password must be at least 6 characters" }),
});

type LoginFormValues = z.infer<typeof loginSchema>;

export function LoginForm() {
  const [loading, setLoading] = useState(false);
  const login = useLoginStore((state: { login: (email: string, password: string) => Promise<void> }) => state.login);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    setLoading(true);
    await login(data.email, data.password);
    setLoading(false);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="w-full max-w-md space-y-6 bg-white p-8 rounded-lg shadow-md"
    >
      <h1 className="text-3xl font-bold text-center mb-6">Welcome to Fraction Admin</h1>
      <div>
        <Input
          type="email"
          placeholder="Email"
          {...register("email")}
          className="mb-2"
          autoComplete="email"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mb-2">{errors.email.message}</p>
        )}
      </div>
      <div>
        <Input
          type="password"
          placeholder="Password"
          {...register("password")}
          className="mb-2"
          autoComplete="current-password"
        />
        {errors.password && (
          <p className="text-red-500 text-sm mb-2">{errors.password.message}</p>
        )}
      </div>
      <Button
        type="submit"
        className="w-full bg-black text-white hover:bg-gray-900"
        disabled={loading}
      >
        {loading ? "Logging in..." : "Log In"}
      </Button>
      <div className="text-center mt-4">
        <a href="#" className="text-gray-500 text-sm hover:underline">
          Forgot Password?
        </a>
      </div>
    </form>
  );
}
