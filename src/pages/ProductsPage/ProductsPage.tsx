
import { useEffect, useState } from "react";
import "./ProductsPage.css";

import ProductCard from "../../components/Products/ProductCard";
import SearchBar from "../../components/SearchBar/SearchBar";
import Pagination from "../../components/Pagination/Pagination";
import Breadcrumbs from "../../components/Breadcrumbs/Breadcrumbs";
import { getAllProducts } from "../../services/productService";
import type { Product } from "../../models/Product";


function ProductsPage() {


    // ----- State

    const [products, setProducts] = useState<Product[]>([]);

    const [searchText, setSearchText] = useState("");

    const [currentPage, setCurrentPage] = useState(0);

    const [totalPages, setTotalPages] = useState(0);



    // ----- Load Products

    useEffect(() => {
        async function loadProducts() {
            const data = await getAllProducts(currentPage, 8);
            setProducts(data.content);
            setTotalPages(data.totalPages);
        }

        void loadProducts();
    }, [currentPage]);



    // ----- Scroll to Top

    useEffect(() => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    }, [currentPage]);



    // ----- Derived Data

    const filteredProducts = products.filter((product) =>
        product.title
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );


    // ----- Render

    return (

        <section className="products-page fade-in-fast">

            <Breadcrumbs
                items={[
                    { label: "Home", path: "/" },
                    { label: "Products" },
                ]}
            />


            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
            />

            <div className="all-products stagger-item">
                {filteredProducts.map((product) => (

                    <ProductCard
                        key={product.slug}
                        title={product.title}
                        slug={product.slug}
                        tag={product.tag}
                        price={product.price}
                        imageUrl={product.imageUrl}
                        category={product.category}
                    />
                ))}
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={setCurrentPage}
            />
        </section>
    );

}


export default ProductsPage;
