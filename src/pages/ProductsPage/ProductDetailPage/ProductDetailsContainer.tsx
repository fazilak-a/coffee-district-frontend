import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import ProductDetailPage from "./ProductDetailPage.tsx";
import { getCoffeeBySlug, getCookieBySlug, getMachineBySlug } from "../../../services/productService.ts";
import { buildCoffeeSpecs } from "../../../models/coffeeSpecs.ts";
import { buildCookieSpecs } from "../../../models/cookieSpecs.ts";
import { buildMachineSpecs } from "../../../models/machineSpecs.ts";
import type { Coffee } from "../../../models/Coffee";
import type { Cookie } from "../../../models/Cookie";
import type { Machine } from "../../../models/Machine";

type AnyProduct = Coffee | Cookie | Machine;




function ProductDetailsContainer() {
    const { category, slug } = useParams();
    const [product, setProduct] = useState<AnyProduct | null>(null);



    useEffect(() => {
        async function loadProduct() {
            if (!slug) return;
            if (category === "coffee") {
                setProduct(await getCoffeeBySlug(slug));
            } else if (category === "cookies") {
                setProduct(await getCookieBySlug(slug));
            } else if (category === "machinery") {
                setProduct(await getMachineBySlug(slug));
            }
        }

        void loadProduct();
    }, [category, slug]);

    if (!product) {
        return <p>Loading...</p>;
    }

    const specs =
        category === "coffee" ? buildCoffeeSpecs(product as Coffee) :
            category === "cookies" ? buildCookieSpecs(product as Cookie) :
                buildMachineSpecs(product as Machine);

    return (
        <ProductDetailPage
            slug={product.slug}
            category={product.category}
            title={product.title}
            tag={product.tag}
            price={product.price}
            description={product.description}
            imageUrl={product.imageUrl}
            specs={specs}
        />
    );
}

export default ProductDetailsContainer;




