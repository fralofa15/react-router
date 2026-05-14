import { NavLink } from "react-router";
function Navbar() {
    return(
        <nav>
            <NavLink to="/">
                Home
            </NavLink>
            <NavLink to="/about">
                About
            </NavLink>
            <NavLink to="/products">
                Products
            </NavLink>
        </nav>
    );
}
export default Navbar