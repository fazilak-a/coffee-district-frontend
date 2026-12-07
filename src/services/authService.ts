import api from "./api";
import type { User } from "../context/AuthContext.ts";



    export async function loginUser(data: { email: string; password: string }) {
        const params = new URLSearchParams();
        params.append("email", data.email);
        params.append("password", data.password);



        await api.post("/auth/login", params, {
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
        });

        }


        export async function registerUser(data: {
            fullName: string;
            email: string;
            password: string;
        }) {
            const response = await api.post("/auth/register", data);

            return response.data;
    }


    export async function getCurrentUser(): Promise<User | null> {
        try {
            const response = await api.get("/auth/me");
            return response.data;
        } catch {
            return null;
        }
    }


    export async function logoutUser() {
        await api.post("/auth/logout");
    }