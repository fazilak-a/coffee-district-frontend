
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { AuthContext } from "./AuthContext";
import type { User } from "./AuthContext";
import { getCurrentUser, logoutUser } from "../services/authService";

function AuthProvider({ children }: { children: ReactNode }) {

    const [user, setUser] = useState<User | null>(() => {

        const storedUser = localStorage.getItem("user");

        if (!storedUser || storedUser === "null") {
            return null;
        }

        const parsedUser = JSON.parse(storedUser) as User;
        return { ...parsedUser, role: parsedUser.role || "USER" };
    });

    const [loading, setLoading] = useState(true);

    const loadUser = async () => {
        try {
            setLoading(true);

            const currentUser = await getCurrentUser();

            const normalizedUser = currentUser
                ? { ...currentUser, role: currentUser.role || "USER" }
                : null;

            setUser(normalizedUser);

            if (normalizedUser) {
                localStorage.setItem("user", JSON.stringify(normalizedUser));
            } else {
                localStorage.removeItem("user");
            }

            return normalizedUser;
        } catch (err: unknown) {
            console.error("Error loading user:", err);
            setUser(null);
            localStorage.removeItem("user");
            return null;
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        void loadUser();
    }, []);

    const logout = async () => {
        try {
            await logoutUser();
        } catch (err: unknown) {
            console.error("Error logging out:", err);
        } finally {
            setUser(null);
            localStorage.removeItem("user");
            window.location.href = "/";
        }
    };

    return (
        <AuthContext.Provider
            value={{ user, loading, setUser, loadUser, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export default AuthProvider;
