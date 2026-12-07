import "./Navbar.css";
import {Link, NavLink} from "react-router-dom";
import useCart from "../../hooks/useCart";
import logoHome from "../../assets/images/Logo/logo-minimal-final.png";



function Navbar() {

    const { cartItems } = useCart();
    const itemCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);


    return (
        <header className="navbar fade-in-slow">

            <div className="logo-home">
                <Link to="/home">
                    <img src={logoHome} alt="coffee district logo"/>
                </Link>
            </div>


            <nav className="navbar-links">
                <NavLink to="/our-story"
                         className={({isActive}) =>
                             isActive? "active" : ""
                         }
                >Our Story</NavLink>

                <NavLink to="/products"
                         className={({isActive}) =>
                             isActive? "active" : ""
                         }
                >Shop All</NavLink>

                <NavLink to="/categories"
                         className={({isActive}) =>
                             isActive? "active" : ""
                         }
                >Categories</NavLink>

                <NavLink to="/login"
                         className={({isActive}) =>
                             isActive? "active" : ""
                         }
                >Account</NavLink>

                <NavLink to="/cart"
                         className={({isActive}) =>
                             isActive? "active" : ""
                         }
                >My Cart ({itemCount})</NavLink>
            </nav>

        </header>
    );
}



export default Navbar;