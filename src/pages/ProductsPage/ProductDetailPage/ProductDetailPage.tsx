
import "./ProductDetailPage.css";
import { useState } from "react";
import useCart from "../../../hooks/useCart";
import Breadcrumbs from "../../../components/Breadcrumbs/Breadcrumbs";
import iconHeart from "../../../assets/images/Icons/icon-heart-outlined96.png";

interface SpecRow {
    label: string;
    value: string;
}

interface ProductDetailPageProps {
    category: string;
    title: string;
    slug: string;
    tag: string;
    price: number;
    description: string;
    imageUrl: string;
    specs: SpecRow[];
}



const categoryBreadcrumbs: Record<string, { label: string; path: string }> = {
    COFFEE: { label: "Coffees", path: "/categories/coffees" },
    COOKIES: { label: "Cookies", path: "/categories/cookies" },
    MACHINERY: { label: "Machinery", path: "/categories/machinery" }
};

function ProductDetailPage({
                               category,
                               title,
                               slug,
                               tag,
                               price,
                               description,
                               imageUrl,
                               specs,
                           }: ProductDetailPageProps) {

    const { addToCart } = useCart();

    function handleAddToCart() {
        addToCart({
            title,
            slug,
            price,
            imageUrl,
            quantity,
        });
    }

    const [quantity, setQuantity] = useState(1);

    function decrease() {
        setQuantity((prev) => Math.max(1, prev - 1));
    }

    function increase() {
        setQuantity((prev) => prev + 1);
    }


    const categoryInfo = categoryBreadcrumbs[category] ?? {
        label: category,
        path: "/products"
    };

    return (
        <section className="product-detail-page fade-in-fast">

            <Breadcrumbs
                items={[
                    { label: "Home", path: "/" },

                    { label: "Categories", path: "/products" },

                    { label: categoryInfo.label, path: categoryInfo.path },

                    { label: title }
                ]}
            />

            <div className="product-detail-main-container">

                <div className="product-image-container">
                    <img src={imageUrl} alt={title} />
                </div>

                <div className="product-detail-info-container">

                    <span className="tag">{tag}</span>
                    <h1 className="title">{title}</h1>

                    <p className="description">{description}</p>

                    <table className="product-detail-specs">
                        <tbody>
                        {specs.map((spec) => (
                            <tr key={spec.label}>
                                <td className="spec-label">{spec.label}</td>
                                <td className="spec-value">{spec.value}</td>
                            </tr>
                        ))}
                        </tbody>
                    </table>

                    <div className="detail-price-container">
                        <p className="price">{price.toFixed(2).replace('.', ',')} €</p>
                        <h5>Shipping calculated at checkout</h5>
                    </div>

                    <div className="product-detail-actions">

                        <div className="quantity-selector">
                            <button onClick={decrease}>−</button>
                            <span>{quantity}</span>
                            <button onClick={increase}>+</button>
                        </div>

                        <div className="action-selector">
                            <button className="cart-btn" onClick={handleAddToCart}>
                                Add to Cart
                            </button>
                            <button className="wishlist-btn">
                                <img src={iconHeart} alt={title} />
                            </button>
                        </div>

                    </div>
                </div>
            </div>

        </section>
    );
}

export default ProductDetailPage;
