
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import AppLayout from "./components/Layout/AppLayout";

import HomePage from "./pages/HomePage/HomePage";
import OurStoryPage from "./pages/OurStoryPage/OurStoryPage";
import CategoriesPage from "./pages/CategoriesPage/CategoriesPage";
import CoffeesPage from "./pages/ProductsPage/CoffeesPage/CoffeesPage";
import CookiesPage from "./pages/ProductsPage/CookiesPage/CookiesPage";
import MachineryPage from "./pages/ProductsPage/MachineryPage/MachineryPage";
import ProductsPage from "./pages/ProductsPage/ProductsPage";
import ProductDetailsContainer from "./pages/ProductsPage/ProductDetailPage/ProductDetailsContainer";
import CartPage from "./pages/CartPage/CartPage";
import LoginPage from "./pages/AuthPage/LoginPage";
import RegisterPage from "./pages/AuthPage/RegisterPage";
import AccountPage from "./pages/AccountPage/AccountPage";

import CartProvider from "./context/CartProvider";
import AuthProvider from "./context/AuthProvider";
import ScrollToTop from "./components/ScrollToTop/ScrollToTop";



function App() {
    return (
        <AuthProvider>
            <CartProvider>
                <BrowserRouter>
                    <ScrollToTop />
                    <Routes>
                        <Route element={<AppLayout />}>
                            <Route path="/" element={<HomePage />} />
                            <Route path="/our-story" element={<OurStoryPage />} />
                            <Route path="/products" element={<ProductsPage />} />
                            <Route path="/products/:category/:slug" element={<ProductDetailsContainer />} />
                            <Route path="/categories" element={<CategoriesPage />} />
                            <Route path="/categories/coffees" element={<CoffeesPage />} />
                            <Route path="/categories/cookies" element={<CookiesPage />} />
                            <Route path="/categories/machinery" element={<MachineryPage />} />
                            <Route path="/cart" element={<CartPage />} />
                            <Route path="/login" element={<LoginPage />} />
                            <Route path="/register" element={<RegisterPage />} />
                            <Route path="/account" element={<AccountPage />} />
                        </Route>

                        <Route path="*" element={<Navigate to="/" replace />} />
                    </Routes>
                </BrowserRouter>
            </CartProvider>
        </AuthProvider>
    );
}

export default App;
