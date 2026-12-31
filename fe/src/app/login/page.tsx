import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth-layout";
import { SignIn } from "./sign-in";
export const metadata: Metadata = {
  title: "Đăng nhập",
};
 
export default function SignInPage() {
  return (
    <AuthLayout>
      <SignIn/>
    </AuthLayout>
  );
}
 