import { useEffect, useState } from "react";
import "../ProductsStatic.css";
import "./CookiesPage.css";
import CookieBanner from "../../../assets/images/Banners/sample-cookie-hero-banner.png"

import ProductCard from "../../../components/Products/ProductCard";
import SearchBar from "../../../components/SearchBar/SearchBar";
import Pagination from "../../../components/Pagination/Pagination";
import Breadcrumbs from "../../../components/Breadcrumbs/Breadcrumbs";
import {getAllCookies} from "../../../services/productService";
import type { Cookie } from "../../../models/Cookie";




function CookiesPage() {

    // ----- State


    const [cookies, setCookies] = useState<Cookie[]>([]);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);


    useEffect(() => {
        async function loadCookies() {
            const data = await getAllCookies(currentPage, 8);
            setCookies(data.content);
            setTotalPages(data.totalPages);
        }


        void loadCookies();
    }, [currentPage]);



    // ----- Derived Data


    const filteredCookies = cookies.filter((cookie) =>
        cookie.title
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );



    // ----- Render


    return (
        <section className="cookie-section fade-in-fast">

            <Breadcrumbs
                items={[
                    { label: "Home", path: "/" },
                    { label: "Categories", path: "/categories" },
                    { label: "Cookies" },
                ]}
            />


            <img className="cookie-banner elegant-rise"
                 src={CookieBanner}
                 alt="Banner with cookies"
            />

            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
            />

            <div className="all-cookies">
                {filteredCookies.map((cookie) => (
                    <ProductCard
                        key={cookie.slug}
                        title={cookie.title}
                        slug={cookie.slug}
                        tag={cookie.tag}
                        price={cookie.price}
                        imageUrl={cookie.imageUrl}
                        category={cookie.category}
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



export default CookiesPage;

