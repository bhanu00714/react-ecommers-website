
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";
import { useSelector } from "react-redux";

function Navbar() {
  const navigate = useNavigate();
  //parsing logged in user details from local storage
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  //parsing all users details from local storage
  let allUsers = JSON.parse(localStorage.getItem("users")) || [];
  //finding the logged in user details
  let currUser = user
    ? allUsers.find((u) => u.email === user.email)
    : null;
    //logout logic
  let logoutLogics = () =>{
     // Remove logged in user
    localStorage.removeItem("loggedInUser");
    navigate('/')
    // Refresh page
    window.location.reload();
  }
 // loading cart details from global state
  let cartItems = useSelector(globalState => globalState.cart)
  return (
    <nav className="navbar">

      <div className="logo">
        🍽️ FoodieHub
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/veg">Veg</Link>
        <Link to="/nonveg">Non-Veg</Link>
        <Link to="/drinks">Drinks</Link>
        <Link to="/orders">Orders</Link>
        <Link to='/cart'>Cart {cartItems.length}</Link>
        <Link to="/about">About us</Link>
        {user ? (
              <>
                <span>Welcome {currUser.name}</span>
		           <button onClick={logoutLogics}>Logout</button>
               </>
            ): (
             <>
               <Link to="/register">Register</Link>
              <Link to="/login">Login</Link>
             </>
            )}
      </div>

    </nav>
  );
}

export default Navbar;