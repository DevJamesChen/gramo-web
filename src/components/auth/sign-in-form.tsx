"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Emoji } from "@/components/emoji";
import { AuthDivider, OAuthButtons } from "@/components/auth/auth-ui";

const EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;

export function SignInForm() {
  const router = useRouter();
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
    if (!EMAIL_RE.test(email)) return setError("Enter a valid email address.");
    if (!password) return setError("Enter your password.");
    setError("");
    go();
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-5">
      <OAuthButtons onProvider={go} disabled={loading} />
      <AuthDivider label="or continue with email" />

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
        <div className="flex items-center justify-between">
          <Label htmlFor="password">Password</Label>
          <Link
            href="/sign-in"
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            Forgot password?
          </Link>
        </div>
        <div className="relative">
          <Input
            id="password"
            type={showPassword ? "text" : "password"}
            autoComplete="current-password"
            placeholder="••••••••"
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
            Signing in
          </>
        ) : (
          <>
            Sign in
            <Emoji symbol="→" className="text-base" />
          </>
        )}
      </button>
    </form>
  );
}
