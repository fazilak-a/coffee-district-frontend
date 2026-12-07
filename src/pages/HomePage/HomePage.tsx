import "./HomePage.css";
import {Link} from "react-router-dom";
import storyImage from "../../assets/images/Backgrounds/coffee-story.jpg";
import coffeeHeart from "../../assets/images/Backgrounds/coffee-heart.png";
import coffeeRoast from "../../assets/images/Backgrounds/coffee-roast.jpg";
import coffeePack from "../../assets/images/Backgrounds/coffee-pack.jpg";
import coffeeShip from "../../assets/images/Backgrounds/coffee-ship.jpg";
import coffeeSplash from "../../assets/images/Backgrounds/coffee-splash.png"



function HomePage() {


    return (
        <div className="home">

            {/* ---------------------------- Section: Hero ---------------------------- */}

            <section className="home-background fade-in-slow">

                <div className="home-hero">

                    <h1 className="drop-slow-top-first">Fuel your day</h1>

                    <p className="drop-slow-top-second">
                        Small-batch coffee, exquisite flavors and <br/>
                        all the right tools to enhance your daily ritual. <br/>
                        For coffee lovers, just like you.
                    </p>

                    <div className="discover drop-slow-top-second">
                        <Link to="/categories" className="btn-cta hover-hero">
                            Discover
                        </Link>
                    </div>
                </div>
            </section>


            {/* ---------------------------- Section: Quote --------------------------- */}



            <section className="home-quote">
                <p>- enjoy it slowly, life is long -</p>
                <img className="home-quote-splash"  src={coffeeSplash} alt="Coffee Stains" />
            </section>



            {/* ------------------------- Section: How It Works ----------------------- */}

            <section className="how-it-works">
                <h2 className="reveal-delay">From farm to your door</h2>

                <div className="process-container">

                    <div className="process-step">


                        <div className="text-anime reveal-delay">
                            <span className="step-number">1</span>
                            <h3>Source</h3>
                            <p>
                                We visit many farms annually to choose <br/>
                                the best lots for our customers.
                            </p>
                        </div>
                        <div className="process-image-container reveal-image">
                            <img src={coffeeHeart} alt="Art Shape Coffee Beans"/>
                        </div>
                    </div>


                    <div className="process-step">
                        <div className="text-anime reveal-delay">
                            <span className="step-number">2</span>
                            <h3>Roast</h3>
                            <p>
                                We roast only small batches <br/>
                                to retain its unique flavour and character.
                            </p>
                        </div>
                        <div className="process-image-container reveal-image">
                            <img src={coffeeRoast} alt="Coffee Roasting Machine"/>
                        </div>
                    </div>


                    <div className="process-step">
                        <div className="text-anime reveal-delay">
                            <span className="step-number">3</span>
                            <h3>Pack</h3>
                            <p>
                                Always sealed within hours of roasting.
                                <br/> The bag is locked in the good stuff.
                            </p>
                        </div>
                        <div className="process-image-container reveal-image">
                            <img src={coffeePack} alt="Hand with Coffee Beans"/>
                        </div>
                    </div>


                    <div className="process-step">
                        <div className="text-anime reveal-delay">
                            <span className="step-number">4</span>
                            <h3>Ship</h3>
                            <p>
                                Orders are shipped within 48h. <br/>
                                Your coffee will always be fresh.
                            </p>
                        </div>
                        <div className="process-image-container reveal-image">
                            <img src={coffeeShip} alt="3 Cups with Coffee"/>
                        </div>
                    </div>

                </div>
            </section>


            {/* --------------------------- Section: Mindset -------------------------- */}

            <section className="mindset reveal-bottom">

                <div className="story-mindset">
                    <p>MUCH MORE THAN COFFEE.</p>
                    <span>IT'S A MINDSET.</span>
                </div>

            </section>


            {/* -------------------------- Section: Our Story ------------------------- */}

            <section className="our-story">

                <div className="story">
                    <div className="story-image reveal-left">
                        <img src={storyImage} alt="Fresh coffee"/>
                    </div>

                    <div className="story-text reveal-right">
                        <span>Our Story</span>
                        <h2>
                            Born across <br/> the world, <br/>
                            brewed with soul.
                        </h2>
                        <p>
                            Coffee District started with a single bag of single-origin beans. <br/>
                            We believe with good coffee is where good ideas start to flow.
                        </p>
                        <Link to="/our-story" className="btn-outline hover-grow">
                            Read our full story
                        </Link>
                    </div>
                </div>
            </section>


            {/* -------------------------- Section: Newsletter ------------------------ */}

            <section className="newsletter">

                <div className="news">

                    <div className="news-text reveal-left">
                        <p>
                            Do you want the latest news, exclusive offers and tips
                            <br/>
                            delivered straight to your inbox?
                        </p>
                        <span>Add your email to get on the list.</span>
                    </div>

                    <form className="news-form" onSubmit={(e) => e.preventDefault()}>
                        <input
                            type="email"
                            placeholder="Your email address"
                            aria-label="Email address"
                            required
                        />
                        <button type="submit">SUBSCRIBE</button>
                    </form>
                </div>

            </section>
        </div>
    );
}


export default HomePage;