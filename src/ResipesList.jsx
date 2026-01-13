import React, { useState } from "react";
import { useLocation, Link } from "react-router-dom";
import { recipesList } from "./data";

export default function RecipesList() {
  const location = useLocation();
  const username = location.state?.username;
//   const recipesList = [
//     { id: 1, name: "Classic Margherita Pizza", servings: 4 },
//     { id: 4, name: "Chicken Alfredo Pasta", servings: 4 },
//     { id: 2, name: "Vegetarian Stir-Fry", servings: 3 },
//     { id: 5, name: "Mango Salsa Chicken", servings: 3 },
//     { id: 9, name: "Caprese Salad", servings: 2 },
//   ];

  const [minServings, setMinServings] = useState("");

  const filteredRecipes = recipesList.filter((recipe) => {
    if (!minServings) return true;
    return recipe.servings >= Number(minServings);
  });

  return (
    <>
      <h1>Welcome {username}!</h1>
      <div>
        <label htmlFor="servings">Search by minimum servings:</label>
        <input
          type="number"
          id="servings"
          value={minServings}
          onChange={(e) => setMinServings(e.target.value)}
        />
      </div>
      <ul>
        {filteredRecipes.map((recipe) => (
          <li key={recipe.id}>
            <Link to={`/recipe/${recipe.id}`} state={{ recipe }}>{recipe.name}</Link>
            <span> - Servings: {recipe.servings}</span>
          </li>
        ))}
      </ul>
    </>
  );
}
