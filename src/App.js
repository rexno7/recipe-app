// App.js
import React, { useState } from 'react';
import RecipeList from './components/RecipeList';
import RecipeForm from './components/RecipeForm';
import { v4 as uuidv4 } from 'uuid';

const App = () => {
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  const handleNewRecipe = () => {
    const newRecipe = {
      id: uuidv4(),
      name: '',
      thumbnail: '',
      ingredients: '',
      instructions: '',
    };
    setSelectedRecipe(newRecipe);
  }

  const handleRecipeClick = (recipe) => {
    setSelectedRecipe(recipe);
  };

  const handleUpdateRecipe = (newRecipe) => {
    const existingRecipeIndex = recipes.findIndex((r) => r.id === newRecipe.id);
    if (existingRecipeIndex === -1) {
      setRecipes([...recipes, newRecipe]);
    } else {
      const updatedRecipes = [...recipes];
      updatedRecipes[existingRecipeIndex] = newRecipe;
      setRecipes(updatedRecipes);
    }
    setSelectedRecipe(null);
  };

  return (
    <div>
      <h1>Recipe App</h1>
      <RecipeList recipes={recipes} onRecipeClick={handleRecipeClick} />
      {selectedRecipe && (
        <RecipeForm
        recipe={selectedRecipe}
        onUpdateRecipe={handleUpdateRecipe}
        onClose={() => setSelectedRecipe(null)}
        />
      )}
      <button onClick={handleNewRecipe}>Add Recipe</button>
      <div>{recipes.length}</div>
    </div>
  );
};

export default App;