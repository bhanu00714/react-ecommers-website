import { useDispatch } from "react-redux";
import "./NonVeg.css";
import { addToCart } from "./CartSlice";
import { toast, ToastContainer } from "react-toastify";

function NonVeg() {
  let dispatch = useDispatch();
  const foods = [
    {
      id: 1,
      name: "Chicken Biryani",
      price: 250,
      rating: 4.9,
      description: "Delicious Hyderabadi dum biryani with aromatic spices.",
      image: "https://images.unsplash.com/photo-1565080654997-7d6f3b4f4f7e?w=500"
    },
    {
      id: 2,
      name: "Chicken 65",
      price: 180,
      rating: 4.7,
      description: "Crispy and spicy fried chicken with Indian flavours.",
      image: "https://images.unsplash.com/photo-1608039829572-78524f79c4c7?w=500"
    },
    {
      id: 3,
      name: "Butter Chicken",
      price: 240,
      rating: 4.8,
      description: "Tender chicken cooked in rich creamy tomato gravy.",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500"
    },
    {
      id: 4,
      name: "Chicken Tikka",
      price: 220,
      rating: 4.6,
      description: "Juicy grilled chicken pieces marinated with spices.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 5,
      name: "Mutton Biryani",
      price: 320,
      rating: 4.9,
      description: "Traditional mutton dum biryani with rich flavours.",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      id: 6,
      name: "Chicken Fried Rice",
      price: 180,
      rating: 4.5,
      description: "Fried rice tossed with chicken, vegetables and sauces.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 7,
      name: "Chicken Burger",
      price: 150,
      rating: 4.5,
      description: "Crispy chicken patty with fresh lettuce and cheese.",
      image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?w=500"
    },
    {
      id: 8,
      name: "Fish Fry",
      price: 200,
      rating: 4.6,
      description: "Fresh fish marinated with spices and shallow fried.",
      image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=500"
    },
    {
      id: 9,
      name: "Prawns Fry",
      price: 260,
      rating: 4.7,
      description: "Spicy and crispy prawns fried with special masala.",
      image: "https://images.unsplash.com/photo-1565680018434-b513d5e5fd47?w=500"
    },
    {
      id: 10,
      name: "Chicken Noodles",
      price: 160,
      rating: 4.4,
      description: "Hot noodles tossed with chicken and vegetables.",
      image: "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=500"
    },
    {
      id: 11,
      name: "Chicken Shawarma",
      price: 140,
      rating: 4.6,
      description: "Juicy chicken wrapped with vegetables and creamy sauce.",
      image: "https://images.unsplash.com/photo-1529006557810-274b9b2fc783?w=500"
    },
    {
      id: 12,
      name: "Grilled Chicken",
      price: 280,
      rating: 4.8,
      description: "Perfectly grilled chicken with delicious seasoning.",
      image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?w=500"
    },
    {
      id: 13,
      name: "Egg Biryani",
      price: 150,
      rating: 4.5,
      description: "Flavourful basmati rice served with boiled eggs.",
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      id: 14,
      name: "Chicken Lollipop",
      price: 190,
      rating: 4.7,
      description: "Crispy chicken wings coated with spicy sauce.",
      image: "https://images.unsplash.com/photo-1626082927389-6cd097cdc6ec?w=500"
    },
    {
      id: 15,
      name: "Fish Curry",
      price: 210,
      rating: 4.5,
      description: "Traditional fish curry cooked in tangy spicy gravy.",
      image: "https://images.unsplash.com/photo-1535399831218-d5bd36d1a6b3?w=500"
    },
    {
      id: 16,
      name: "Mutton Curry",
      price: 290,
      rating: 4.8,
      description: "Soft mutton pieces cooked in rich Indian masala.",
      image: "https://images.unsplash.com/photo-1545247181-516773cae754?w=500"
    },
    {
      id: 17,
      name: "Chicken Kebab",
      price: 200,
      rating: 4.6,
      description: "Delicious spicy chicken kebabs grilled to perfection.",
      image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=500"
    },
    {
      id: 18,
      name: "Egg Fried Rice",
      price: 130,
      rating: 4.4,
      description: "Fried rice mixed with scrambled eggs and vegetables.",
      image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500"
    },
    {
      id: 19,
      name: "Chicken Pizza",
      price: 260,
      rating: 4.7,
      description: "Cheesy pizza topped with chicken and fresh vegetables.",
      image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=500"
    },
    {
      id: 20,
      name: "Chicken Thali",
      price: 280,
      rating: 4.8,
      description: "Complete meal with chicken curry, rice, roti and sides.",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500"
    }
  ];

  return (
    <div className="nonveg-page">
      <ToastContainer position="bottom-right" autoClose={2000}></ToastContainer>
      {/* Food Cards */}
      <div className="nonveg-container">
        
        {foods.map((food) => (
          <div className="nonveg-card" key={food.id}>

            <div className="nonveg-image">
              <img src={food.image} alt={food.name} />
              <span className="nonveg-badge">Non-Veg</span>
            </div>

            <div className="nonveg-details">
              <h2>{food.name}</h2>

              <div className="nonveg-rating">
                ⭐ {food.rating} <span>•</span> 25-35 mins
              </div>

              <p>{food.description}</p>

              <div className="nonveg-bottom">
                <h3>₹{food.price}</h3>
                <button onClick={()=>{
                  dispatch(addToCart(food));
                  toast.success(`Product ${food.name} is added to cart successfully`)
                }}>Add to Cart</button>
              </div>
            </div>

          </div>
        ))}

      </div>
    </div>
  );
}

export default NonVeg;