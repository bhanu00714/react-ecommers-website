import "./About.css";

function About() {
  return (
    <div className="about-page">

      {/* About Heading */}
      <div className="about-heading">
        <h1>🍽️ About FoodieHub</h1>
        <p>Bringing delicious food and happiness to your doorstep!</p>
      </div>

      {/* About Content */}
      <div className="about-container">

        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800"
            alt="Restaurant Food"
          />
        </div>

        <div className="about-content">
          <h2>Who We Are</h2>

          <p>
            Welcome to FoodieHub! We are passionate about delivering
            delicious and fresh food directly to your doorstep.
            Our platform brings together a variety of vegetarian,
            non-vegetarian and refreshing drinks in one place.
          </p>

          <p>
            We believe that great food creates great memories.
            That's why we focus on quality, taste and customer
            satisfaction.
          </p>

          <button>Explore Our Menu</button>
        </div>

      </div>

      {/* Our Mission and Vision */}
      <div className="about-features">

        <div className="about-card">
          <h2>🎯 Our Mission</h2>
          <p>
            To provide delicious, fresh and quality food with
            a convenient and enjoyable online ordering experience.
          </p>
        </div>

        <div className="about-card">
          <h2>🌟 Our Vision</h2>
          <p>
            To become a trusted food ordering platform that
            connects people with their favourite meals.
          </p>
        </div>

        <div className="about-card">
          <h2>❤️ Our Values</h2>
          <p>
            Quality, customer satisfaction, freshness and
            convenience are the values that guide us.
          </p>
        </div>

      </div>

      {/* Footer Message */}
      <div className="about-footer">
        <h2>Thank You for Choosing FoodieHub!</h2>
        <p>Good Food. Great Moments. Happy Customers.</p>
      </div>

    </div>
  );
}

export default About;