/* eslint-disable @next/next/no-img-element */
"use client";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { register as registerUser } from "@/lib/api/auth";
import { useAuthStore } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface RegisterValues {
  name: string;
  email: string;
  password: string;
  phone?: string;
  referralId?: string;
}

export default function RegisterForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm<RegisterValues>({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      phone: "",
      referralId: ""
    }
  });

  const onSubmit = async (values: RegisterValues) => {
    setError(null);
    try {
      const session = await registerUser(values);
      setSession(session.token, session.user);
      document.cookie = `nw_token=${session.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
      router.replace("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <form className="space-y-5" onSubmit={handleSubmit(onSubmit)}>
      <Input label="Full name" required {...register("name")} />
      <Input label="Email address" type="email" required {...register("email")} />
      <Input
        label="Password"
        type="password"
        required
        minLength={8}
        {...register("password")}
        hint="At least 8 characters with upper, lower, number, and symbol."
      />
      <Input label="Phone (optional)" type="tel" {...register("phone")} />
      <Input
        label="Referral ID"
        placeholder="Optional affiliate ID of your sponsor"
        {...register("referralId")}
      />
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Creating account..." : "Create account"}
      </Button>
    </form>
  );
}
