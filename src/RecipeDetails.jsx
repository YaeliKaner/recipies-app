import React from "react";
import { useParams } from "react-router-dom";
import { recipesList } from "./data";

export default function RecipeDetails() {
  const { id } = useParams();
  const recipe = recipesList.find((r) => r.id === Number(id));

  if (!recipe) {
    return <p>Recipe not found</p>;
  }

  return (
    <>
      <h1>Recipe Details for Recipe ID: {id}</h1>
      <h2>Recipe name: {recipe.name}</h2>
      <h3>Servings: {recipe.servings}</h3>
    </>
  );
}
