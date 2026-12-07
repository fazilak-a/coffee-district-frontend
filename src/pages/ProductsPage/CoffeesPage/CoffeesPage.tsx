import { useEffect, useState } from "react";
import "../ProductsStatic.css";
import "./CoffeesPage.css";
import CoffeeBanner from "../../../assets/images/Banners/sample-coffee-hero-banner.png"

import SearchBar from "../../../components/SearchBar/SearchBar";
import ProductCard from "../../../components/Products/ProductCard";
import Pagination from "../../../components/Pagination/Pagination";
import Breadcrumbs from "../../../components/Breadcrumbs/Breadcrumbs";
import { getAllCoffees } from "../../../services/productService";
import type { Coffee } from "../../../models/Coffee";




function CoffeesPage() {


    // ----- State

    const [coffees, setCoffees] = useState<Coffee[]>([]);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);



    useEffect(() => {
        async function loadCoffees() {
            const data = await getAllCoffees(currentPage, 8);
            setCoffees(data.content);
            setTotalPages(data.totalPages);
        }

        void loadCoffees();
    }, [currentPage]);




    // ----- Derived Data

    const filteredCoffees = coffees.filter((coffee) =>
        coffee.title
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );



    // ----- Render



    return (
        <section className="coffee-section fade-in-fast">



            <Breadcrumbs
                items={[
                    { label: "Home", path: "/" },
                    { label: "Categories", path: "/categories" },
                    { label: "Coffees" },
                ]}
            />


            <img className="coffee-banner elegant-rise"
                 src={CoffeeBanner}
                 alt= "Banner with coffee splash"
            />


            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
            />

            <div className="all-coffees">
                {filteredCoffees.map((coffee) => (
                    <ProductCard
                        key={coffee.slug}
                        title={coffee.title}
                        slug={coffee.slug}
                        tag={coffee.tag}
                        price={coffee.price}
                        imageUrl={coffee.imageUrl}
                        category={coffee.category}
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


export default CoffeesPage;
