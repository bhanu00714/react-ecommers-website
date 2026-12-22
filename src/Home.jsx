import "./Home.css";

function Home() {
  //parsed loggin user info from local storage to js
  let user = JSON.parse(localStorage.getItem("loggedInUser"));
  //parsed all users info from local storage to js
  let allUsers = JSON.parse(localStorage.getItem("users")) || [];
  //found the user who are logged in the one user to get only their details
  let currUser = user
    ? allUsers.find((u) => u.email === user.email)
    : null;
  const categories = [
    {
      name: "Vegetarian",
      description: "Fresh and delicious veg meals",
      image: "https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500",
      link: "/veg"
    },
    {
      name: "Non-Vegetarian",
      description: "Tasty chicken and meat dishes",
      image: "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500",
      link: "/nonveg"
    },
    {
      name: "Drinks",
      description: "Refreshing juices and beverages",
      image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?w=500",
      link: "/drinks"
    }
  ];

  const popularFoods = [
    {
      name: "Veg Biryani",
      price: 180,
      rating: 4.8,
      image: "https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500"
    },
    {
      name: "Chicken Biryani",
      price: 250,
      rating: 4.9,
      image: "https://images.unsplash.com/photo-1565080654997-7d6f3b4f4f7e?w=500"
    },
    {
      name: "Paneer Butter Masala",
      price: 190,
      rating: 4.7,
      image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500"
    },
    {
      name: "Chocolate Milkshake",
      price: 120,
      rating: 4.6,
      image: "https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=500"
    }
  ];

  return (
    <div className="home-page">


      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <span className="hero-tag">Delicious Food, Delivered Fast</span>
          {/* used the current user data */}
          {user? <h2>Welcome {currUser.name}</h2>: <span></span>}
          
          <h1>
            Enjoy Your <span>Favourite Food</span>
          </h1>

          <p>
            Discover delicious meals, refreshing drinks, and amazing flavours.
            Order your favourite food and enjoy every bite!
          </p>

          <div className="hero-buttons">
            <a href="/veg" className="explore-btn">
              Explore Menu
            </a>

            <a href="/orders" className="orders-btn">
              My Orders
            </a>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="section-heading">
          <h2>Explore Our Menu</h2>
          <p>Choose your favourite food category</p>
        </div>

        <div className="categories-container">
          {categories.map((category, index) => (
            <div className="category-card" key={index}>
              <img src={category.image} alt={category.name} />

              <div className="category-info">
                <h3>{category.name}</h3>
                <p>{category.description}</p>

                <a href={category.link}>
                  Explore →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Popular Food Section */}
      <section className="popular-section">
        <div className="section-heading">
          <h2>Popular Dishes ⭐</h2>
          <p>Our customers' favourite dishes</p>
        </div>

        <div className="popular-container">
          {popularFoods.map((food, index) => (
            <div className="popular-card" key={index}>
              <img src={food.image} alt={food.name} />

              <div className="popular-info">
                <h3>{food.name}</h3>

                <div className="popular-bottom">
                  <span>₹{food.price}</span>
                  <span>⭐ {food.rating}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Special Offer */}
      <section className="offer-section">
        <div>
          <h2>Special Offer! 🎉</h2>
          <p>
            Get 20% OFF on your first order.
            Enjoy delicious food at amazing prices!
          </p>
          <a href="/veg">Order Now</a>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <h2>🍽️ FoodieHub</h2>
        <p>Good Food. Good Mood. Delivered With Love.</p>

        <div className="footer-links">
          <a href="/home">Home</a>
          <a href="/veg">Veg</a>
          <a href="/nonveg">Non-Veg</a>
          <a href="/drinks">Drinks</a>
        </div>

        <p className="copyright">
          © 2026 FoodieHub. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
}

export default Home;