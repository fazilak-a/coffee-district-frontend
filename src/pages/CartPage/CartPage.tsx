import "./CartPage.css";
import CartItemRow from "../../components/Cart/CartItemRow";

import useCart from "../../hooks/useCart";

function CartPage() {
    const { cartItems, removeFromCart, updateQuantity } = useCart();

    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    const total = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);

    if (cartItems.length === 0) {
        return (
            <section className="cart-page-empty fade-in-fast">
                <div className="empty-layout">
                    <h2>Your cart is empty.</h2>
                </div>
            </section>
        );
    }

    return (
        <section className="cart-page-container fade-in-fast">

            <div className="cart-header">
                <h1>Your Shopping Cart</h1>
            </div>

            <div className="cart-layout">

                <div className="cart-items">

                    <div className="cart-sub-header">
                        <div>Item</div>
                        <div>Unit Price</div>
                        <div>Quantity</div>
                        <div>Final Price</div>
                        <div></div>
                    </div>

                    {cartItems.map((item) => (
                        <CartItemRow
                            key={item.slug}
                            item={item}
                            onRemove={removeFromCart}
                            onQuantityChange={updateQuantity}
                        />
                    ))}
                </div>

                <hr className="divider" />

                <div className="cart-summary-container">
                    <h2>Order Summary</h2>

                    <div className="summary-line">
                        <span>Items</span>
                        <span>{itemCount}</span>
                    </div>

                    <div className="summary-line">
                        <span>Subtotal</span>
                        <span>{total.toFixed(2)} €</span>
                    </div>

                    <p className="tax-shipping">Taxes and shipping calculated at checkout</p>

                    <hr />

                    <div className="summary-total">
                        <span>Total</span>
                        <span>{total.toFixed(2)} €</span>
                    </div>

                    <button className="checkout-btn">Checkout</button>
                </div>

            </div>
        </section>
    );
}

export default CartPage;
