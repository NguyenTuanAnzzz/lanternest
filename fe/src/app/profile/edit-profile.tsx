"use client"
import { get, put } from "@/lib/api";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { FieldErrors, Profile, ProfileForm } from "./profile-form";
import { toast } from "sonner";
import { useAuth } from "../contexts/auth-context";

export function EditProfile() {

    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);
    const router = useRouter();
    const [profile, setProfile] = useState<Profile | null>(null);
    const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
    const { reload } = useAuth();

    useEffect(() => {
        async function load() {
            try {
                const response = await get("/api/users/me/profile");
                if (response.status === 401) {
                    router.replace("/login");
                    return;
                }
                if (!response.ok) {
                    setError("Chưa tải được hồ sơ. Bạn tải lại trang nhé.");
                    return;
                }
                setProfile(await response.json());
            } catch {
                setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");
            }
        }
        load();
    }, [router]);

    async function handleSave(event: React.SubmitEvent<HTMLFormElement>) {

        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError("");
        setFieldErrors({});
        setPending(true);
        try {
            const response = await put("/api/users/me/profile", {
                fullName: form.get("fullName"),
                dateOfBirth: form.get("dateOfBirth"),
                phone: form.get("phone"),
            });


            if (!response.ok) {
                const problem = await response.json();
                if (problem.errors) {
                    setFieldErrors(problem.errors);   // lỗi từng ô
                } else {
                    setError(problem.detail);         // lỗi chung, ví dụ trùng số
                }
                return;
            }
            toast.success("Đã lưu hồ sơ");
            await reload();
            router.push("/");
        } catch {
            setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");

        } finally {
            setPending(false);
        }
    }

    if (profile === null) {
        return <p>{error || "Đang tải hồ sơ..."}</p>;
    }
    return (
        <ProfileForm
            profile={profile}
            onSubmit={handleSave}
            error={error}
            fieldErrors={fieldErrors}
            pending={pending}
        />
    );

}