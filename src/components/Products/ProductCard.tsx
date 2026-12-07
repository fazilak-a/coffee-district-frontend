
import "./ProductCard.css";

import { Link } from "react-router-dom";
import useCart from "../../hooks/useCart.tsx";


interface ProductCardProps {
    title: string;
    slug: string;
    tag: string;
    price: number;
    imageUrl: string;
    category: string;
}


function ProductCard({ title, slug, tag, price, imageUrl, category }: ProductCardProps) {

    const { addToCart } = useCart();


    function handleAddToCart() {
        addToCart({
            slug,
            title,
            price,
            imageUrl,
            quantity: 1,
        });
    }


    return (
        <article className="product-card">

            <div className="product-image hover-lift">
                <img src={imageUrl} alt={title} />
            </div>

            <span className="product-tag">{tag}</span>

            <h2 className="product-title">{title}</h2>

            <Link to={`/products/${category.toLowerCase()}/${slug}`}>
                <span className="view-details">View Details →</span>
            </Link>

            <div className="product-footer">
                <span className="price">{price.toFixed(2)} €</span>
                <button className="add-to" onClick={handleAddToCart}>
                    Add to Cart
                </button>
            </div>

        </article>
    );
}

export default ProductCard;
