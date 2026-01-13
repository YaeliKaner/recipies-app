import React from "react";
import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <header style={{ textAlign: "center", marginBottom: "40px" }}>
        <h1>Welcome to Recipe World!</h1>
        <p>Discover delicious recipes from around the globe.</p>
      </header>

      {/* <section style={{ display: "flex", justifyContent: "space-around" }}> */}
        <div style={{ textAlign: "center" }}>
          {/* <h2>Explore Recipes</h2> */}
          <Link to="/recipesList">
            <button style={{ padding: "10px 20px", marginTop: "10px" }}>
              View Recipes
            </button>
          </Link>
        </div>

        {/* <div style={{ textAlign: "center" }}>
          <h2>Add Your Own</h2>
          <Link to="/addRecipe">
            <button style={{ padding: "10px 20px", marginTop: "10px" }}>
              Submit a Recipe
            </button>
          </Link>
        </div>

        <div style={{ textAlign: "center" }}>
          <h2>About Us</h2>
          <Link to="/about">
            <button style={{ padding: "10px 20px", marginTop: "10px" }}>
              Learn More
            </button>
          </Link>
        </div> */}
      {/* </section> */}

      <footer style={{ textAlign: "center", marginTop: "50px" }}>
        <p>&copy; 2025 Recipe World. All rights reserved.</p>
      </footer>
    </div>
  );
}