// App.js
import React, { useState } from 'react';
import RecipeList from './components/RecipeList';
import RecipeDialog from './components/RecipeDialog';
import { v4 as uuidv4 } from 'uuid';

const App = () => {
  const [recipes, setRecipes] = useState([
    {
      id: uuidv4(), 
      name: 'Eggs', 
      thumbnail: 'https://imgs.search.brave.com/jDydHshehR7ykWFCMI8au0_0PWxPUWpM5fss4IKBTlU/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pLnBp/bmltZy5jb20vb3Jp/Z2luYWxzLzkxLzVm/LzQxLzkxNWY0MTQ2/Y2U3MTJiMjkzNWM4/ZjJhZTIyYzE1OWYx/LmpwZw',
      ingredients: ['eggs', 'butter', 'salt'],
      instructions: 'scramble',
    }]);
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
      <div class="toolbar">
        <button onClick={handleNewRecipe}>New Recipe</button>
      </div>
      <RecipeList recipes={recipes} onRecipeClick={handleRecipeClick} />
      {selectedRecipe && (
        <RecipeDialog
        recipe={selectedRecipe}
        onUpdateRecipe={handleUpdateRecipe}
        onClose={() => setSelectedRecipe(null)}
        />
      )}
    </div>
  );
};

export default App;