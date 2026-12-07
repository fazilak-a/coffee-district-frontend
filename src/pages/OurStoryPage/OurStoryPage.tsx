import "./OurStoryPage.css";
import ourstory1 from "../../assets/images/Backgrounds/ourstory1.jpg";





function OurStory() {

    return (

        <section className="our-story-page fade-in-fast">
            <div className="story-page">
                <img
                    className="story-page-image"
                    src={ourstory1}
                    alt="Coffee Store"
                />

                <div className="story-page-text">
                    {/* Main heading for the Our Story page */}

                    <h1>Our Story</h1>

                    <p>
                        Coffee District began with a simple love for coffee <br/>
                        and that way of making us slow down and enjoy the moment.
                    </p>

                    <p>
                        Inspired by flavours, scents, cultures and traditions from around the world, we created a place
                        for those who love to appreciate the small ritual behind every cup.
                    </p>

                    <p>
                        We care about people behind the coffee. <br/>
                        We support communities, trade fairness, environment protection and sustainability of the craft, <br />
                        while ethically source the best beans that deliver quality <br/>
                        and character to every brew.
                    </p>

                    <p>
                        For us, coffee is much more than coffee. <br/>
                        It is a ritual, a pause, that extraordinary moment that <br/>
                        brings people together. <br/>
                        And quite often, is exactly what you need.
                    </p>
                </div>
            </div>
        </section>
    );
}



export default OurStory;