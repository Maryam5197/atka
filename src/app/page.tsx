import React from "react";

const HomePage = () => {
  return (
    <div>
      <h1 style={{ fontSize: "44px", color: "#8b0000" }}>🍽️ Welcome to Foodies Hub</h1>
      <img
        src="/restaurant.jpg"
        alt="Restaurant"
        width={400}
        style={{ marginTop: "20px", borderRadius: "12px", boxShadow: "0 4px 14px rgba(0,0,0,0.2)" }}
      />

      <section style={{ marginTop: "30px" }}>
        <h2>🔥 Our Specialties</h2>
        <ul style={{ fontSize: "18px" }}>
          <li>🍕 Italian Pizza with fresh toppings</li>
          <li>🥘 Traditional Pakistani Karahi</li>
          <li>🍔 Juicy Burgers & Fries</li>
          <li>🍰 Delicious Cakes & Desserts</li>
        </ul>
      </section>

      <section style={{ marginTop: "30px" }}>
        <h2>✨ Why Choose Us?</h2>
        <p style={{ fontSize: "18px" }}>
          At Foodies Hub, we serve love on every plate. Our chefs are passionate 
          about blending traditional flavors with modern style. Fresh ingredients, 
          hygienic cooking, and a cozy environment make us the perfect place for 
          family and friends.
        </p>
      </section>
    </div>
  );
};

export default HomePage;
