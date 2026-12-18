
import { Link } from "react-router-dom";
import "./Navbar.css";
import { useSelector } from "react-redux";
import { FaHorse, FaHorseHead } from "react-icons/fa6";

function Navbar() {
  let cartItems = useSelector(globalState => globalState.cart)
  return (
    <nav className="navbar">

      <div className="logo">
        🍽️ FoodieHub
      </div>

      <div className="nav-links">
        <Link to="/">	<FaHorseHead />Home</Link>
        <Link to="/veg">Veg</Link>
        <Link to="/nonveg">Non-Veg</Link>
        <Link to="/drinks">Drinks</Link>
        <Link to="/orders">Orders</Link>
        <Link to='/cart'>Cart {cartItems.length}</Link>
        <Link to="/about">About us</Link>
        <Link to="/signin">sign in</Link>
      </div>

    </nav>
  );
}

export default Navbar;