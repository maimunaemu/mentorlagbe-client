import { Suspense } from "react";
import {
  AuthForm,
  AuthFormFallback,
} from "@/components/auth/AuthForm";

export const metadata = { title: "Sign In" };

export default function SignInPage() {
  return (
    <Suspense fallback={<AuthFormFallback />}>
      <AuthForm mode="sign-in" />
    </Suspense>
  );
}
