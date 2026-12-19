import { Suspense } from "react";
import {
  AuthForm,
  AuthFormFallback,
} from "@/components/auth/AuthForm";

export const metadata = { title: "Sign Up" };

export default function SignUpPage() {
  return (
    <Suspense fallback={<AuthFormFallback />}>
      <AuthForm mode="sign-up" />
    </Suspense>
  );
}
