import { useDispatch } from "react-redux";
import "./Veg.css";
import { addToCart } from "./CartSlice";
import { ToastContainer, toast } from "react-toastify";
//import "react-toastify/dist/ReactToastify.css";
function Veg() {
  let dispatch = useDispatch();
  const foods = [
    {
      id: 1,
      name: "Paneer Butter Masala",
      price: 180,
      rating: 4.8,
      description: "Soft paneer cubes in rich and creamy tomato gravy.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 2,
      name: "Veg Biryani",
      price: 160,
      rating: 4.7,
      description: "Aromatic basmati rice cooked with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      id: 3,
      name: "Masala Dosa",
      price: 90,
      rating: 4.5,
      description: "Crispy dosa filled with delicious potato masala.",
      image: "https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=500"
    },
    {
      id: 4,
      name: "Veg Fried Rice",
      price: 130,
      rating: 4.4,
      description: "Fried rice tossed with fresh vegetables and spices.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 5,
      name: "Margherita Pizza",
      price: 220,
      rating: 4.8,
      description: "Classic pizza topped with cheese and tomato sauce.",
      image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
    },
    {
      id: 6,
      name: "Veg Burger",
      price: 110,
      rating: 4.3,
      description: "Crispy vegetable patty with fresh lettuce and cheese.",
      image: "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=500"
    },
    {
      id: 7,
      name: "Chole Bhature",
      price: 120,
      rating: 4.6,
      description: "Spicy chickpea curry served with fluffy bhature.",
      image: "https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500"
    },
    {
      id: 8,
      name: "Palak Paneer",
      price: 170,
      rating: 4.5,
      description: "Fresh paneer cooked in smooth spinach gravy.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 9,
      name: "Veg Noodles",
      price: 120,
      rating: 4.4,
      description: "Delicious noodles tossed with vegetables and sauces.",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },
    {
      id: 10,
      name: "Paneer Tikka",
      price: 190,
      rating: 4.7,
      description: "Grilled paneer cubes marinated with Indian spices.",
      image: "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500"
    },
    {
      id: 11,
      name: "Veg Momos",
      price: 100,
      rating: 4.5,
      description: "Steamed dumplings stuffed with fresh vegetables.",
      image: "https://images.unsplash.com/photo-1563245372-f21724e3856d?w=500"
    },
    {
      id: 12,
      name: "Pav Bhaji",
      price: 100,
      rating: 4.6,
      description: "Spicy mashed vegetable curry served with buttered pav.",
      image: "https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500"
    },
    {
      id: 13,
      name: "Veg Manchurian",
      price: 140,
      rating: 4.4,
      description: "Crispy vegetable balls in spicy Manchurian sauce.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
      id: 14,
      name: "Mushroom Masala",
      price: 160,
      rating: 4.5,
      description: "Fresh mushrooms cooked in spicy Indian gravy.",
      image: "https://images.unsplash.com/photo-1505576399270-565b52d4ac71?w=500"
    },
    {
      id: 15,
      name: "Aloo Paratha",
      price: 80,
      rating: 4.3,
      description: "Indian flatbread stuffed with spicy mashed potatoes.",
      image: "https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500"
    },
    {
      id: 16,
      name: "Veg Pulao",
      price: 140,
      rating: 4.4,
      description: "Flavoured rice cooked with vegetables and spices.",
      image: "https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500"
    },
    {
      id: 17,
      name: "Malai Kofta",
      price: 190,
      rating: 4.7,
      description: "Soft vegetable dumplings in creamy gravy.",
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      id: 18,
      name: "Spring Rolls",
      price: 110,
      rating: 4.4,
      description: "Crispy rolls filled with seasoned vegetables.",
      image: "https://images.unsplash.com/photo-1548507200-7a8a6e1a8f6c?w=500"
    },
    {
      id: 19,
      name: "Cheese Sandwich",
      price: 90,
      rating: 4.3,
      description: "Toasted sandwich loaded with melted cheese.",
      image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=500"
    },
    {
      id: 20,
      name: "Veg Thali",
      price: 220,
      rating: 4.8,
      description: "Complete Indian meal with rice, roti, curry and sides.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    }
  ];

  return (
    <>
    <ToastContainer position="bottom-right" autoClose={2000}/>
    <div className="veg-page">

      {/* Food Cards */}
      <div className="veg-container">
      
        {foods.map((food) => (
          <div className="food-card" key={food.id}>

            <div className="food-image">
              <img src={food.image} alt={food.name} />
              <span className="veg-badge">Pure Veg</span>
            </div>

            <div className="food-details">
              <h2>{food.name}</h2>

              <div className="food-rating">
                ⭐ {food.rating} <span>•</span> 20-30 mins
              </div>

              <p>{food.description}</p>

              <div className="food-bottom">
                <h3>₹{food.price}</h3>
                <button onClick={()=>{
                  dispatch(addToCart(food));
                  toast.success(`Product ${food.name} added to cart successfully!`);
                }}
                
                >Add to Cart</button>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
    </>
  );
}

export default Veg;