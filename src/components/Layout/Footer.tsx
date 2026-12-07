import "./Footer.css";


function Footer() {

    return (

        <footer className="footer">


            {/* ---------------- Top Section ---------------- */}

            <div className="footer-top">

                <div className="footer-column legal">
                    <h4>Legal Statement</h4>
                    <p>Terms & Conditions</p>
                    <p>Privacy Policy</p>
                    <p>Accessibility</p>
                </div>

                <div className="footer-column customer">
                    <h4>Customer Care</h4>
                    <p>FAQs</p>
                    <p>Shipping</p>
                    <p>Returns</p>
                    <p>Contact Us</p>
                </div>

                <div className="footer-column social">
                    <h4>Social</h4>
                    <p>Instagram</p>
                    <p>Facebook</p>
                    <p>TikTok</p>
                </div>

                <div className="rights">
                    © 2026 by Coffee District. All rights reserved.
                </div>
            </div>

            <hr />

            {/* ---------------- Bottom Section ---------------- */}

            <div className="footer-bottom">
                <p className="logo">COFFEE DISTRICT</p>
            </div>
        </footer>
    );
}

export default Footer;