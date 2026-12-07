import { createContext } from "react";


        export type User = {
            id: number;
            email: string;
            fullName: string;
            role: "USER" | "ADMIN";
        };



        export type AuthContextType = {
            user: User | null;
            loading: boolean;
            setUser: (user: User | null) => void;
            loadUser: () => Promise<User | null>;
            logout: () => Promise<void>;
        };



export const AuthContext =
    createContext<AuthContextType | null>(null);