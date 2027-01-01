"use client";
import { createContext, useContext, useEffect, useState } from "react";
import { get, post } from "@/lib/api";
import { Profile } from "../profile/profile-form";

// Cái hộp chứa dữ liệu dùng chung
type AuthContextValue = {
    user: Profile | null | undefined;
    reload: () => Promise<void>;
    logout: () => Promise<boolean>;
};
const AuthContext = createContext<AuthContextValue | null>(null);

// (1) MỚI: chỉ hỏi server, không đụng tới state
async function fetchUser(): Promise<Profile | null> {
    try {
        const response = await get("/api/users/me/profile");
        return response.ok ? await response.json() : null;
    } catch {
        return null;
    }
}

// Người bỏ dữ liệu vào hộp
export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<Profile | null | undefined>(undefined);

    // (2) SỬA: gọn còn một dòng
    async function reload() {
        setUser(await fetchUser());
    }

    async function logout() {
        try {
            const response = await post("/api/auth/logout");
            if (response.ok) setUser(null);
            return response.ok;
        } catch {
            return false;
        }
    }

    // (3) SỬA: có kết quả rồi mới setUser
    useEffect(() => {
        fetchUser().then(setUser);
    }, []);

    return <AuthContext value={{ user, reload, logout }}>{children}</AuthContext>;
}

// Cách lấy dữ liệu ra
export function useAuth() {
    const value = useContext(AuthContext);
    if (value === null) {
        throw new Error("useAuth phải nằm trong AuthProvider");
    }
    return value;
}