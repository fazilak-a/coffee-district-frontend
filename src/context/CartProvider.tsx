
import { useState, useEffect } from "react";
import type { ReactNode } from "react";
import { CartContext } from "./CartContext.ts";
import type { CartItem } from "../models/CartItem";

function CartProvider({ children }: { children: ReactNode }) {

    const [cartItems, setCartItems] = useState<CartItem[]>(() => {

        const saved = localStorage.getItem("cartItems");
        return saved ? JSON.parse(saved) : [];
    });

    useEffect(() => {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);

    function addToCart(item: CartItem) {
        setCartItems((prev) => {
            const existingItem = prev.find((cartItem) => cartItem.slug === item.slug);

            if (existingItem) {
                return prev.map((cartItem) =>
                    cartItem.slug === item.slug
                        ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
                        : cartItem
                );
            }

            return [...prev, item];
        });
    }

    function removeFromCart(slug: string) {
        setCartItems((prev) => prev.filter((cartItem) => cartItem.slug !== slug));
    }

    function updateQuantity(slug: string, newQuantity: number) {
        setCartItems((prev) =>
            prev.map((cartItem) =>
                cartItem.slug === slug
                    ? { ...cartItem, quantity: Math.max(1, newQuantity) }
                    : cartItem
            )
        );
    }

    return (
        <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity }}>
            {children}
        </CartContext.Provider>
    );
}

export default CartProvider;

