"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Emoji } from "@/components/emoji";
import { AuthDivider, OAuthButtons } from "@/components/auth/auth-ui";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

const planLabels: Record<string, string> = {
  free: "Free",
  pro: "Pro",
  coach: "Coach",
};

export function SignUpForm({ plan }: { plan?: string }) {
  const router = useRouter();
  const planLabel = plan ? planLabels[plan.toLowerCase()] : undefined;

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function go() {
    setLoading(true);
    window.setTimeout(() => router.push("/"), 900);
  }

  function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (name.trim().length < 2) return setError("Tell us your name.");
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    if (password.length < 8)
      return setError("Use at least 8 characters for your password.");
    setError("");
    go();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      {planLabel ? (
        <div className="flex items-center justify-between rounded-lg border border-brand/30 bg-brand/[0.06] px-3 py-2 text-xs">
          <span className="text-muted-foreground">Selected plan</span>
          <span className="font-medium text-brand-strong">{planLabel}</span>
        </div>
      ) : null}

      <OAuthButtons onProvider={go} disabled={loading} />
      <AuthDivider label="or sign up with email" />

      <div className="flex flex-col gap-2">
        <Label htmlFor="name">Full name</Label>
        <Input
          id="name"
          autoComplete="name"
          placeholder="Alex Rivera"
          value={name}
          disabled={loading}
          onChange={(e) => setName(e.target.value)}
          className="h-10"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="email">Email</Label>
        <Input
          id="email"
          type="email"
          autoComplete="email"
          placeholder="you@email.com"
          value={email}
          disabled={loading}
          onChange={(e) => setEmail(e.target.value)}
          className="h-10"
        />
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            disabled={loading}
            onChange={(e) => setPassword(e.target.value)}
            className="h-10 pr-10"
          />
          <button
            type="button"
            onClick={() => setShowPassword((v) => !v)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <Emoji symbol={showPassword ? "🙈" : "👁️"} className="text-sm" />
          </button>
        </div>
      </div>

      {error ? <p className="text-xs text-destructive">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className={cn(
          buttonVariants({ variant: "default" }),
          "h-11 font-semibold",
        )}
      >
        {loading ? (
          <>
            <Emoji symbol="⏳" className="animate-spin text-sm" />
            Creating your account
          </>
        ) : (
          <>
            Create account
            <Emoji symbol="→" className="text-base" />
          </>
        )}
      </button>

      <p className="text-center text-xs leading-relaxed text-muted-foreground">
        By continuing you agree to Gramo&apos;s{" "}
        <a href="#" className="underline underline-offset-2 hover:text-foreground">
          Terms
        </a>{" "}
        and{" "}
        <a href="#" className="underline underline-offset-2 hover:text-foreground">
          Privacy Policy
        </a>
        .
      </p>
    </form>
  );
}
