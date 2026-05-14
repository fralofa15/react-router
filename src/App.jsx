import Home from "./assets/pages/home";
import About from "./assets/pages/about";
import Products from "./assets/pages/products";
import { Route, Routes } from "react-router";

function App() {
    return(
        <>
        <h1>React router store</h1>
        <Routes>
            <Route path="/" element={<Home/>}/>
            <Route path="/About" element={<About/>}/>
            <Route path="/Products" element={<Products/>}/>
        </Routes>
        </>
    );
}

export default App
