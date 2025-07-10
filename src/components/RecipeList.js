import React from 'react';

const RecipeList = ({ recipes, onRecipeClick }) => {
  return (
    <div>
      {recipes.map((recipe) => (
        <div key={recipe.id} onClick={() => onRecipeClick(recipe)}>
          <img src={recipe.thumbnail === '' ? null : recipe.thumbnail} alt={recipe.name} />
          <h3>{recipe.name}</h3>
        </div>
      ))}
    </div>
  );
};

export default RecipeList;