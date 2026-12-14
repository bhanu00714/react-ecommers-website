// import { useSelector } from "react-redux";
// import "./Cart.css";

// function Cart() {
//   let cartItems = useSelector(globalState => globalState.cart)
//   return (
//     <div className="cart-page">


//       {/* Cart Heading */}
//       <div className="cart-heading">
        
//       </div>

//     </div>
//   );
// }

// export default Cart;
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css";
import { ToastContainer, toast } from "react-toastify";
import { clearCart, decrementCart, incrementCart, removeFromCart } from "./CartSlice";

function Cart() {
  let cartItems = useSelector(globalState => globalState.cart);
  let dispatch = useDispatch();

  return (
    <div className="cart-page">
      <ToastContainer position="top-right" autoClose={2000}></ToastContainer>
      {/* Cart Heading */}
      <div className="cart-heading">
        <h1>🛒 My Shopping Cart</h1>
        <p>Your favourite food is just a step away!</p>
      </div>

      {/* Cart Items */}
      <div className="cart-container">

        {cartItems.length === 0 ? (
          <h2>Your cart is empty!</h2>
        ) : (

          cartItems.map((item) => (

            <div className="cart-card" key={item.name}>

              <img
                src={item.image}
                alt={item.name}
                className="cart-image"
              />

              <div className="cart-details">
                <h2>{item.name}</h2>
                <p>Price: ₹{item.price}</p>
                <p>Quantity: {item.quantity}</p>
              </div>
              <button onClick={() => {dispatch(incrementCart(item));
                toast.success(`Product ${item.name} added`);}}>  
                +
              </button>
              <button onClick={() => {dispatch(decrementCart(item));
                toast.error(`Product ${item.name} removed`);}}>  
                - 
              </button>
              <button onClick={() => {dispatch(removeFromCart(item));
                toast.error(`Product ${item.name} removed from cart successfully!`);}}>  
                Remove
              </button>
		

            </div>

          ))

        )}
      </div>
      <button onClick={() => {dispatch(clearCart());
                toast.error(`Cart Cleared`);}}>  
                Clear Cart
              </button>

    </div>
  );
}

export default Cart;