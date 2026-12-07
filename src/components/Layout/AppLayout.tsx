    import { Outlet } from "react-router-dom";
    import "./AppLayout.css";

    import Navbar from "./Navbar";
    import Footer from "./Footer";



    function AppLayout() {
        return (
            <div className="app-layout">
                <Navbar />
                <main className="app-layout__main">
                    <Outlet />
                </main>
                <Footer />
            </div>
        );
    }



    export default AppLayout;


