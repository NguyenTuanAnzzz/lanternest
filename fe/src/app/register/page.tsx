import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth-layout";
import { SignUp } from "./sign-up";

export const metadata: Metadata = {
  title: "Đăng ký",
};

export default function SignUpPage() {
  return (
    <AuthLayout>
      <SignUp />
    </AuthLayout>
  );
}
