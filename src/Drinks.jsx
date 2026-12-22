import { useDispatch } from "react-redux";
import "./Drinks.css";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function Drinks() {
  //loading useDispatch to sent items to global state
  let dispatch = useDispatch();
  //writing all items
  const drinks = [
    {
      id: 1,
      name: "Mango Juice",
      price: 1,
      rating: 4.8,
      description: "Fresh and sweet mango juice made with ripe mangoes.",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
      id: 2,
      name: "Cold Coffee",
      price: 100,
      rating: 4.7,
      description: "Chilled creamy coffee with a rich coffee flavour.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
      id: 3,
      name: "Chocolate Milkshake",
      price: 120,
      rating: 4.8,
      description: "Thick chocolate milkshake topped with chocolate.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      id: 4,
      name: "Strawberry Shake",
      price: 110,
      rating: 4.6,
      description: "Delicious strawberry milkshake with fresh berries.",
      image: "https://images.unsplash.com/photo-1553787499-6f913324f6c1?w=500"
    },
    {
      id: 5,
      name: "Orange Juice",
      price: 70,
      rating: 4.5,
      description: "Freshly squeezed orange juice full of freshness.",
      image: "https://images.unsplash.com/photo-1613478223719-2ab802602423?w=500"
    },
    {
      id: 6,
      name: "Watermelon Juice",
      price: 65,
      rating: 4.4,
      description: "Refreshing watermelon juice perfect for summer.",
      image: "https://images.unsplash.com/photo-1525385133512-2f3bdd039054?w=500"
    },
    {
      id: 7,
      name: "Pineapple Juice",
      price: 75,
      rating: 4.5,
      description: "Fresh tropical pineapple juice with natural sweetness.",
      image: "https://images.unsplash.com/photo-1589733955941-5eeaf752f6dd?w=500"
    },
    {
      id: 8,
      name: "Oreo Milkshake",
      price: 130,
      rating: 4.9,
      description: "Creamy milkshake blended with delicious Oreo cookies.",
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    },
    {
      id: 9,
      name: "Vanilla Milkshake",
      price: 100,
      rating: 4.5,
      description: "Smooth and creamy vanilla flavoured milkshake.",
      image: "https://images.unsplash.com/photo-1579954115545-a95591f28bfc?w=500"
    },
    {
      id: 10,
      name: "Fresh Lime Soda",
      price: 60,
      rating: 4.4,
      description: "Refreshing lime soda with a sweet and tangy taste.",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
      id: 11,
      name: "Lemon Iced Tea",
      price: 80,
      rating: 4.5,
      description: "Chilled tea with refreshing lemon flavour.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    },
    {
      id: 12,
      name: "Blue Lagoon",
      price: 140,
      rating: 4.7,
      description: "Colourful blue citrus cooler with a refreshing taste.",
      image: "https://images.unsplash.com/photo-1536935338788846bb9981813?w=500"
    },
    {
      id: 13,
      name: "Mojito",
      price: 120,
      rating: 4.8,
      description: "Refreshing mint and lime drink with crushed ice.",
      image: "https://images.unsplash.com/photo-1513558161293-cdaf765edfd4?w=500"
    },
    {
      id: 14,
      name: "Sweet Lassi",
      price: 70,
      rating: 4.6,
      description: "Traditional creamy and sweet yogurt-based drink.",
      image: "https://images.unsplash.com/photo-1570197788417-0e82375c9371?w=500"
    },
    {
      id: 15,
      name: "Buttermilk",
      price: 40,
      rating: 4.3,
      description: "Traditional chilled buttermilk with Indian spices.",
      image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500"
    },
    {
      id: 16,
      name: "Coconut Water",
      price: 45,
      rating: 4.5,
      description: "Natural and refreshing tender coconut water.",
      image: "https://images.unsplash.com/photo-1553909489-cd47e0ef937f?w=500"
    },
    {
      id: 17,
      name: "Mixed Fruit Juice",
      price: 90,
      rating: 4.6,
      description: "Healthy juice prepared with fresh seasonal fruits.",
      image: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=500"
    },
    {
      id: 18,
      name: "Iced Cappuccino",
      price: 120,
      rating: 4.7,
      description: "Cold coffee topped with creamy milk foam.",
      image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500"
    },
    {
      id: 19,
      name: "Cold Chocolate",
      price: 110,
      rating: 4.6,
      description: "Rich and delicious chilled chocolate drink.",
      image: "https://images.unsplash.com/photo-1542990253-0b8be9c4b6f4?w=500"
    },
    {
      id: 20,
      name: "Green Tea",
      price: 50,
      rating: 4.3,
      description: "Light and refreshing green tea.",
      image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=500"
    }
  ];

  return (
    <div className="drinks-page">

      {/* toastcontainer tag to implement toast messages */}
      <ToastContainer position="bottom-right" autoClose={2000}></ToastContainer>
      {/* Drink Cards */}
      <div className="drinks-container">
        {/* mapping drinks to display on screen */}
        {drinks.map((drink) => (
          <div className="drink-card" key={drink.id}>

            <div className="drink-image">
              <img src={drink.image} alt={drink.name} />
              <span className="drink-badge">Fresh Drink</span>
            </div>

            <div className="drink-details">
              <h2>{drink.name}</h2>

              <div className="drink-rating">
                ⭐ {drink.rating} <span>•</span> 10-15 mins
              </div>

              <p>{drink.description}</p>
              {/* performing toast.success and dispatching current item data to global state */}
              <div className="drink-bottom">
                <h3>₹{drink.price}</h3>
                <button onClick={()=>{
                  dispatch(addToCart(drink));
                  toast.success(`Drink ${drink.name} added to cart successfully`)
                }}
                >Add to Cart</button>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default Drinks;