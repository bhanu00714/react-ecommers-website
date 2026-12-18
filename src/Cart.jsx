// import { useDispatch, useSelector } from "react-redux";
// import "./Cart.css";
// import { ToastContainer, toast } from "react-toastify";
// import {
//   clearCart,
//   decrementCart,
//   incrementCart,
//   removeFromCart
// } from "./CartSlice";

// function Cart() {

//   let cartItems = useSelector(globalState => globalState.cart);
//   let dispatch = useDispatch();

//   return (
//     <div className="cart-page">

//       {/* Toast Notifications */}
//       <ToastContainer position="top-right" autoClose={2000} />

//       {/* Cart Heading */}
//       <div className="cart-heading">
//         <h1>🛒 My Shopping Cart</h1>
//         <p>Your favourite food is just a step away!</p>
//       </div>

//       {/* Cart Items */}
//       <div className="cart-container">

//         {cartItems.length === 0 ? (

//           <h2>Your cart is empty!</h2>

//         ) : (

//           cartItems.map((item) => (

//             <div className="cart-card" key={item.id}>

//               {/* Food Image */}
//               <img
//                 src={item.image}
//                 alt={item.name}
//                 className="cart-image"
//               />

//               {/* Food Details */}
//               <div className="cart-details">

//                 <h2>{item.name}</h2>

//                 <p>Price: ₹{item.price}</p>

//                 <p>Quantity: {item.quantity}</p>

//                 <p>
//                   Total: ₹{item.price * item.quantity}
//                 </p>

//               </div>

//               {/* Increment Button */}
//               <button
//                 onClick={() => {
//                   dispatch(incrementCart(item));
//                   toast.success(`Product ${item.name} added`);
//                 }}
//               >
//                 +
//               </button>

//               {/* Decrement Button */}
//               <button
//                 onClick={() => {
//                   dispatch(decrementCart(item));
//                   toast.info(`Quantity decreased for ${item.name}`);
//                 }}
//               >
//                 -
//               </button>

//               {/* Remove Button */}
//               <button
//                 onClick={() => {
//                   dispatch(removeFromCart(item));
//                   toast.error(`${item.name} removed from cart`);
//                 }}
//               >
//                 Remove
//               </button>

//             </div>

//           ))

//         )}

//       </div>

//       {/* Clear Cart Button */}
//       {cartItems.length > 0 && (

//         <button
//           className="clear-cart-btn"
//           onClick={() => {
//             dispatch(clearCart());
//             toast.error("Cart Cleared");
//           }}
//         >
//           Clear Cart
//         </button>

//       )}

//     </div>
//   );
// }

// export default Cart;
import { useDispatch, useSelector } from "react-redux";
import "./Cart.css";

import { ToastContainer, toast } from "react-toastify";

import {
  clearCart,
  decrementCart,
  incrementCart,
  removeFromCart
} from "./CartSlice";
import { addOrders } from "./OrderSlice";
import {QRCode} from "react-qr-code";

function Cart() {

  let cartItems = useSelector(globalState => globalState.cart);
  let dispatch = useDispatch();

  // Total number of different products
  let totalProducts = cartItems.length;

  // Total quantity of all products
  let totalQuantity = cartItems.reduce(
    (total, item) => total + item.quantity, 0
  );

  // Total price of all products
  let totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity, 0
  );

  return (

    <div className="cart-page">

      <ToastContainer position="top-right" autoClose={2000} />

      {/* Main Cart Layout */}
      <div className="cart-layout">

        {/* LEFT SIDE - CART ITEMS */}
        <div className="cart-items-section">

          <h2 className="section-title">
            Your Items ({totalProducts})
          </h2>

          {cartItems.length === 0 ? (

            <div className="empty-cart">
              <h2>Your cart is empty!</h2>
              <p>Add some delicious food to get started.</p>
            </div>

          ) : (

            cartItems.map((item) => (

              <div className="cart-card" key={item.id}>

                {/* Food Image */}
                <img
                  src={item.image}
                  alt={item.name}
                  className="cart-image"
                />

                {/* Food Details */}
                <div className="cart-details">

                  <h2>{item.name}</h2>

                  <p>Price: ₹{item.price}</p>

                  <p>
                    Subtotal: ₹{item.price * item.quantity}
                  </p>

                  {/* Quantity Controls */}
                  <div className="quantity-controls">

                    <button
                      className="decrement-btn"
                      onClick={() => {
                        dispatch(decrementCart(item));
                      }}
                    >
                      -
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      className="increment-btn"
                      onClick={() => {
                        dispatch(incrementCart(item));
                        toast.success(`${item.name} quantity increased`);
                      }}
                    >
                      +
                    </button>

                  </div>

                  {/* Remove Button */}
                  <button
                    className="remove-btn"
                    onClick={() => {
                      dispatch(removeFromCart(item));
                      toast.error(`${item.name} removed from cart`);
                    }}
                  >
                    Remove
                  </button>

                </div>

              </div>

            ))

          )}

        </div>


        {/* RIGHT SIDE - ORDER SUMMARY */}
        <div className="cart-summary">

          <h2>Order Summary</h2>

          <div className="summary-details">

            <div className="summary-row">
              <span>Total Products</span>
              <span>{totalProducts}</span>
            </div>

            <div className="summary-row">
              <span>Total Quantity</span>
              <span>{totalQuantity}</span>
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span>₹{totalPrice}</span>
            </div>
            <h4>Scan UPI QR to Pay ₹{totalPrice.toFixed(2)}</h4>
		<QRCode value={`upi://pay?pa=arunaambati75-8@oksbi&pn=BhanuStore&am=${totalPrice.toFixed(2)}&cu=INR`} />
		<p>UPI ID: merchant@upi</p>

            <div className="summary-row">
              <span>Delivery Charges</span>
              <span>FREE</span>
            </div>

            <hr />

            <div className="summary-total">
              <span>Total Amount</span>
              <span>₹{totalPrice}</span>
            </div>

          </div>

          {/* Clear Cart */}
          {cartItems.length > 0 && (

            <button
              className="clear-cart-btn"
              onClick={() => {
                dispatch(clearCart());
                toast.error("Cart Cleared");
              }}
            >
              Clear Cart
            </button>

          )}

          {/* Checkout Button */}
          <button
            className="checkout-btn"
            disabled={cartItems.length === 0}
            onClick={() => {
              toast.success("Proceeding to Checkout!");
              dispatch(addOrders(cartItems));
              dispatch(clearCart())
            }}
          >
            Proceed to Checkout →
          </button>

        </div>

      </div>

    </div>
  );
}

export default Cart;