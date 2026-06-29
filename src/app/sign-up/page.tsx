import type { Metadata } from "next";
import Link from "next/link";

import { AuthShell } from "@/components/auth/auth-shell";
import { SignUpForm } from "@/components/auth/sign-up-form";

export const metadata: Metadata = {
  title: "Get started · Gramo",
  description: "Create your Gramo account and log your first meal in minutes.",
};

export default async function SignUpPage({
  searchParams,
}: {
  searchParams: Promise<{ plan?: string }>;
}) {
  const { plan } = await searchParams;

  return (
    <AuthShell
      title="Create your account"
      subtitle="Set your protein goal and log your first meal in under a minute."
      footer={
        <>
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-medium text-brand-strong transition-colors hover:opacity-80"
          >
            Sign in
          </Link>
        </>
      }
    >
      <SignUpForm plan={plan} />
    </AuthShell>
  );
}
