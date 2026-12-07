import { useEffect, useState } from "react";
import "../ProductsStatic.css";
import "./MachineryPage.css";
import MachineryBanner from "../../../assets/images/Banners/sample-machinery-hero-banner.png"

import ProductCard from "../../../components/Products/ProductCard";
import SearchBar from "../../../components/SearchBar/SearchBar";
import Pagination from "../../../components/Pagination/Pagination";
import Breadcrumbs from "../../../components/Breadcrumbs/Breadcrumbs";
import {getAllMachines} from "../../../services/productService";
import type { Machine } from "../../../models/Machine";




function MachineryPage() {

    // ----- State

    const [machinery, setMachinery] = useState<Machine[]>([]);
    const [searchText, setSearchText] = useState("");
    const [currentPage, setCurrentPage] = useState(0);
    const [totalPages, setTotalPages] = useState(0);



    useEffect(() => {
        async function loadMachinery() {
            const data = await getAllMachines(currentPage, 8);
            setMachinery(data.content);
            setTotalPages(data.totalPages)
        }


        void loadMachinery();
    }, [currentPage]);



    // ----- Derived Data


    const filteredMachinery = machinery.filter((machine) =>
        machine.title
            .toLowerCase()
            .includes(searchText.toLowerCase())
    );



    // ----- Render



    return (
        <section className="machinery-section fade-in-fast">

            <Breadcrumbs
                items={[
                    { label: "Home", path: "/" },
                    { label: "Categories", path: "/categories" },
                    { label: "Machinery" },
                ]}
            />


            <img className="machinery-banner elegant-rise"
                 src={MachineryBanner}
                 alt= "Banner with a coffee grinder"
            />




            <SearchBar
                searchText={searchText}
                setSearchText={setSearchText}
            />


            <div className="all-machinery">
                {filteredMachinery.map((machine) => (
                    <ProductCard
                        key={machine.slug}
                        title={machine.title}
                        slug={machine.slug}
                        tag={machine.tag}
                        price={machine.price}
                        imageUrl={machine.imageUrl}
                        category={machine.category}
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



export default MachineryPage;