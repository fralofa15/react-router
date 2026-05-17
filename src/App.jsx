import Home from "./assets/pages/home";
import About from "./assets/pages/about";
import Products from "./assets/pages/products";
import NotFound from "./assets/pages/notFound";
import Navbar from "./assets/components/navbar";
import MainLayout from "./assets/layouts/mainLayout";
import ProductDetail from "./assets/pages/productsDetail";
import { Route, Routes } from "react-router";

function App() {
    return (
        <>
            <h1>React router store</h1>

            <Routes>
                <Route  element={<MainLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/products/:id" element={<ProductDetail />} />
                    <Route path="*" element={<NotFound />} />
                </Route>
            </Routes>

        </>
    );
}

export default App
