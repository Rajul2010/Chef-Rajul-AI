import { useState } from "react";
import ClaudeRecipe from "./ClaudeRecipe.jsx";
import IngredientsList from "./IngredientsList.jsx";
import { generateRecipe } from "../api.js";

export default function Main() {
  const [ingredients, setIngredients] = useState([]);
  const [recipeShown, setRecipeShown] = useState(false);
  const [recipe, setRecipe] = useState("");
  const [loading, setLoading] = useState(false);

  function addIngredients(formData) {
    const newIngredient = formData.get("ingredient");
    setIngredients((prev) => [...prev, newIngredient]);
  }

  function toggleRecipeShown() {
    setRecipeShown((prev) => !prev);
  }

  async function getRecipe() {
    setLoading(true);

    try {
      const answer = await generateRecipe(ingredients);

      setRecipe(answer);
      setRecipeShown(true);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <form action={addIngredients}>
        <input
          type="text"
          placeholder="e.g. oregano"
          aria-label="Add Ingredient"
          name="ingredient"
          autoComplete="off"
        />
        <button>+ Add Ingredient</button>
      </form>
      {ingredients.length > 0 && (
        <IngredientsList
          ingredients={ingredients}
          toggleRecipe={toggleRecipeShown}
          getRecipe={getRecipe}
        />
      )}
      {loading && (
        <div className="loading">
          <div className="spinner"></div>
          <p>👨‍🍳 Chef Rajul is preparing your recipe...</p>
        </div>
      )}
      {recipeShown && <ClaudeRecipe recipe={recipe} />}
    </main>
  );
}
