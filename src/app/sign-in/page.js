import { Suspense } from "react";
import {
  AuthForm,
  AuthFormFallback,
} from "@/components/auth/AuthForm";
import { AuthPageGuard } from "@/components/auth/AuthPageGuard";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthFormFallback />}>
      <AuthPageGuard><AuthForm mode="sign-in" /></AuthPageGuard>
    </Suspense>
  );
}
