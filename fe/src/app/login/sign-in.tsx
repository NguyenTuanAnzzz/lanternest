"use client"
import { post } from "@/lib/api";
import { useState } from "react";
import { LoginForm } from "./login-form";
import { useRouter } from "next/navigation";

export function SignIn() {

    const [error, setError] = useState("");
    const [pending, setPending] = useState(false);
    const router = useRouter();

    async function handleLogin(event: React.SubmitEvent<HTMLFormElement>) {

        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError("");
        setPending(true);
        try {
            const response = await post("/api/auth/login", {
                email: form.get("email"),
                password: form.get("password"),
            });


            if (!response.ok) {
                const problem = await response.json();
                setError(problem.detail);
                return;
            }

            router.push("/");
        } catch {
            setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");

        } finally {
            setPending(false);
        }
    }

    return (
        <LoginForm onSubmit={handleLogin}
            error={error}
            pending={pending} />
    )

}