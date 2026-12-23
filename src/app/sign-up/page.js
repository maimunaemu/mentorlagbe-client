import { Suspense } from "react";
import {
  AuthForm,
  AuthFormFallback,
} from "@/components/auth/AuthForm";
import { AuthPageGuard } from "@/components/auth/AuthPageGuard";

export const metadata = { title: "Sign Up" };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthFormFallback />}>
      <AuthPageGuard><AuthForm mode="sign-up" /></AuthPageGuard>
    </Suspense>
  );
}
