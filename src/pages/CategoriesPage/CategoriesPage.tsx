import "./CategoriesPage.css";
import { Link } from "react-router-dom";
import coffeeImage from "../../assets/images/Products/category-coffees.jpg";
import cookiesImage from "../../assets/images/Products/category-cookies.jpg";
import machineImage from "../../assets/images/Products/category-machinery.jpg";





function CategoryPage() {

    return (

        <main className="category-page fade-in-fast">

            <section className="categories">


                <h1 className="minimal-scale">SHOP THE DISTRICT</h1>

                <p className="subtitle minimal-scale">
                    Everything you need for the perfect coffee ritual — from bean to machine.
                </p>




                <div className="category stagger-item">


                    {/* ---------------- Coffees ---------------- */}

                    <article className="category-card">
                        <img src={coffeeImage} alt="Coffee beans and bags" />

                        <h2>Coffees</h2>

                        <p>
                            Single origin beans, blends and ground coffees.
                            Dark roasts, light roasts, espresso blends. <br />
                            Your perfect cup starts here.
                        </p>

                        <Link to="/categories/coffees" className="category-link hover-grow">
                            Browse Coffees
                        </Link>
                    </article>


                    {/* ---------------- Cookies ---------------- */}

                    <article className="category-card">
                        <img src={cookiesImage} alt="Cookies" />

                        <h2>Cookies</h2>

                        <p>
                            Handcrafted and artisan cookies.
                            Made to pair with your brew.<br/>
                            Butter-rich, chocolate-dense, <br/>
                            or classic shortbread.
                        </p>

                        <Link to="/categories/cookies" className="category-link hover-grow">
                            Browse Cookies
                        </Link>
                    </article>


                    {/* ---------------- Machinery ---------------- */}

                    <article className="category-card">
                        <img src={machineImage} alt="Machinery" />

                        <h2>Machinery</h2>

                        <p>
                            Espresso machines, grinders, <br/>
                            pour-over kits,
                            french presses
                            and every gadget in between.
                        </p>

                        <Link to="/categories/machinery" className="category-link hover-grow">
                            Browse Machinery
                        </Link>
                    </article>
                </div>
            </section>
        </main>
    );
}

export default CategoryPage;