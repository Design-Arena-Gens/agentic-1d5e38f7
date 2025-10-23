/* eslint-disable @next/next/no-img-element */
"use client";

import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { login, socialLogin } from "@/lib/api/auth";
import { useAuthStore } from "@/hooks/use-auth";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";

interface LoginValues {
  email: string;
  password: string;
}

const socialProviders = [
  {
    name: "Google",
    provider: "google" as const,
    icon: "/google.svg"
  },
  {
    name: "Facebook",
    provider: "facebook" as const,
    icon: "/facebook.svg"
  }
];

export default function LoginForm() {
  const router = useRouter();
  const setSession = useAuthStore((state) => state.setSession);
  const [error, setError] = useState<string | null>(null);
  const {
    register,
    handleSubmit,
    formState: { isSubmitting }
  } = useForm<LoginValues>({
    defaultValues: {
      email: "",
      password: ""
    }
  });

  const onSubmit = async (values: LoginValues) => {
    setError(null);
    try {
      const session = await login(values);
      setSession(session.token, session.user);
      document.cookie = `nw_token=${session.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
      router.replace("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    }
  };

  const handleSocial = async (provider: "google" | "facebook") => {
    setError(null);
    try {
      // In production, retrieve the token from the provider SDK.
      const demoToken = `demo-${provider}-token`;
      const session = await socialLogin(provider, demoToken);
      setSession(session.token, session.user);
      document.cookie = `nw_token=${session.token}; path=/; max-age=${60 * 60 * 24 * 7}`;
      router.replace("/dashboard");
    } catch (err) {
      setError((err as Error).message);
    }
  };

  return (
    <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
      <div className="space-y-4">
        <Input
          type="email"
          label="Email address"
          autoComplete="email"
          required
          {...register("email")}
        />
        <Input
          type="password"
          label="Password"
          autoComplete="current-password"
          required
          {...register("password")}
        />
      </div>
      {error ? <p className="text-sm text-rose-400">{error}</p> : null}
      <Button type="submit" className="w-full" disabled={isSubmitting}>
        {isSubmitting ? "Signing in..." : "Sign in"}
      </Button>
      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span className="h-px flex-1 bg-white/10" />
        or continue with
        <span className="h-px flex-1 bg-white/10" />
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {socialProviders.map((provider) => (
          <Button
            key={provider.provider}
            type="button"
            variant="secondary"
            className="flex items-center justify-center gap-2"
            onClick={() => handleSocial(provider.provider)}
          >
            <img src={provider.icon} alt={provider.name} className="h-5 w-5" />
            {provider.name}
          </Button>
        ))}
      </div>
    </form>
  );
}
