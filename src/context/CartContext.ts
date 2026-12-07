
    import { createContext } from "react";
    import type { CartItem } from "../models/CartItem";



    interface CartContextType {
        cartItems: CartItem[];
        addToCart: (item: CartItem) => void;
        removeFromCart: (slug: string) => void;
        updateQuantity: (slug: string, newQuantity: number) => void;

    }

    export const CartContext
        = createContext<CartContextType | undefined>(undefined);
