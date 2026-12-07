
import "./CartItemRow.css";
import type { CartItem } from "../../models/CartItem";



interface CartItemRowProps {
    item: CartItem;
    onRemove: (slug: string) => void;
    onQuantityChange: (slug: string, newQuantity: number) => void;
}

function CartItemRow({ item, onRemove, onQuantityChange }: CartItemRowProps) {

    return (
        <div className="cart-row-container">

            <div className="cart-product">
                <img src={item.imageUrl} alt={item.title} />
                <h2>{item.title}</h2>
            </div>

            <span className="cart-unit-price">{item.price.toFixed(2)} €</span>

            <div className="qty-btn">
                <button onClick={() => onQuantityChange(item.slug, item.quantity - 1)}>−</button>
                <span>{item.quantity}</span>
                <button onClick={() => onQuantityChange(item.slug, item.quantity + 1)}>+</button>
            </div>

            <p className="cart-item-subtotal">
                {(item.price * item.quantity).toFixed(2)} €
            </p>

            <button className="item-remove" onClick={() => onRemove(item.slug)}>
                Remove
            </button>

        </div>
    );
}

export default CartItemRow;
