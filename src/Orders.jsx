import { useDispatch, useSelector } from "react-redux";
import "./Orders.css";

function Orders() {

  let orders = useSelector(globalState => globalState.orders);
  let dispatch = useDispatch();

  return (

    <div className="orders-page">

      {/* Orders Container */}
      <div className="orders-container">

        {orders.length === 0 ? (

          <div className="empty-orders">
            <div className="empty-icon">📦</div>
            <h2>No Orders Yet!</h2>
            <p>
              You haven't placed any orders yet.
              Start exploring our delicious food menu!
            </p>
          </div>

        ) : (

          orders.map((order) => (

            <div className="order-card" key={order.name}>

              <img
                src={order.image}
                alt={order.name}
                className="order-image"
              />

              <div className="order-details">

                <h2>{order.name}</h2>

                {/* <p>Order ID: {order.id}</p>

                <p>Order Date: {order.date}</p> */}

                <p>Quantity: {order.quantity}</p>

                <p className="order-price">
                  Total: ₹{order.price * order.quantity}
                </p>

              </div>

              <div className="order-status-section">

                {/* <span className={`order-status ${order.status.toLowerCase()}`}>
                  {order.status}
                </span> */}

                <button className="order-details-btn">
                  View Details
                </button>

              </div>

            </div>

          ))

        )}

      </div>

    </div>

  );
}

export default Orders;