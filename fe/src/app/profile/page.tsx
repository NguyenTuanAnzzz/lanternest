import type { Metadata } from "next";
import { AuthLayout } from "@/components/auth-layout";
import { EditProfile } from "./edit-profile";
 
export const metadata: Metadata = {
  title: "Hồ sơ",
};
 
export default function ProfilePage() {
  return (
    <AuthLayout>
      <EditProfile />
    </AuthLayout>
  );
}
 