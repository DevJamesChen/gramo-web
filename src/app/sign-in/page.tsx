import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignInForm } from "@/components/auth/sign-in-form";

export const metadata: Metadata = {
  title: "Sign in · Gramo",
  description: "Sign in to Gramo and keep your streak going.",
};

export default function SignInPage() {
  return (
    <AuthShell
      title="Welcome back"
      subtitle="Sign in to log today's meals and check your macros."
      footer={
        <>
          New to Gramo?{" "}
          <Link
            href="/sign-up"
            className="font-medium text-brand-strong transition-colors hover:opacity-80"
          >
            Create an account
          </Link>
        </>
      }
    >
      <SignInForm />
    </AuthShell>
  );
}
