"use client"
import { useEffect, useState } from "react";
import { RegisterForm } from "./register-form";
import { VerifyForm } from "./verify-form";
import { post } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useAuth } from "../contexts/auth-context";  
export function SignUp() {
  const [email, setEmail] = useState("");
  const [passwordError, setPasswordError] = useState("");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);
  const { reload } = useAuth(); 
  const router = useRouter();
  async function handleRegister(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    if (form.get("password") !== form.get("confirmPassword")) {
      setPasswordError("Hai mật khẩu chưa giống nhau");
      return;
    }
    setPasswordError("");
    setError("");
    const newEmail = String(form.get("email"));
    setPending(true);
    try {
      const response = await post("/api/auth/register", {
        fullName: form.get("fullName"),
        email: newEmail,
        password: form.get("password"),
      })

      if (!response.ok) {
        const problem = await response.json();
        setError(problem.detail);
        return;
      }
      setEmail(newEmail);
      setSecondsLeft(60);
    } catch {
      setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");
    } finally {
      setPending(false);
    }

  }


  async function handleVerify(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const code = new FormData(event.currentTarget).get("code");
    setError("");
    setPending(true);
    try {
      const response = await post("/api/auth/verify-email", { email, code });

      if (!response.ok) {
        const problem = await response.json();
        setError(problem.detail);
        return;
      }
      await reload();  
      router.push("/profile");
    } catch {
      setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");
    } finally {
      setPending(false);
    }

  }

  async function handleResend() {
    setError("");
    setSecondsLeft(60);
    try {
      const response = await post("/api/auth/resend-code", { email });

      if (!response.ok) {
        const problem = await response.json();
        setError(problem.detail);
        return;
      }
    } catch {
      setError("Không kết nối được máy chủ. Bạn thử lại sau nhé.");
      setSecondsLeft(0);
    }
  }

  useEffect(() => {
    if (secondsLeft === 0) {
      return;
    }
    const timer = setTimeout(() => setSecondsLeft(secondsLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [secondsLeft]);

  if (email === "") {
    return (
      <RegisterForm
        onSubmit={handleRegister}
        fieldErrors={{ confirmPassword: passwordError }}
        error={error}
        pending={pending}
      />
    );
  }
  return (
    <VerifyForm
      email={email}
      onSubmit={handleVerify}
      error={error}
      pending={pending}
      onResend={handleResend}
      secondsLeft={secondsLeft}
    />
  );
}
