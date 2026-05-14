import Home from "./assets/pages/home";
import About from "./assets/pages/about";
import Products from "./assets/pages/products";
import NotFound from "./assets/pages/notFound";
import Navbar from "./assets/components/navbar";
import { Route, Routes } from "react-router";

function App() {
    return (
        <>
            <h1>React router store</h1>

            <Navbar />

            <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/products" element={<Products />} />
                <Route path="*" element={<NotFound />} />
            </Routes>

        </>
    );
}

export default App
