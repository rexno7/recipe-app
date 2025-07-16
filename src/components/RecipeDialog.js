import React, { useState } from 'react';

const RecipeDialog = ({ recipe, onUpdateRecipe, onClose }) => {
  const [localRecipe, setLocalRecipe] = useState(recipe);

  const handleSubmit = (event) => {
    event.preventDefault();
    onUpdateRecipe(localRecipe);
    onClose();
  };

  const handleCancel = () => {
    onClose();
  }

  return (
    <div className="dialog">
      <form onSubmit={handleSubmit}>
        <input
          id="recipename"
          type="text"
          value={localRecipe.name}
          onChange={(event) => setLocalRecipe({...localRecipe, 'name': event.target.value})}
          placeholder="Recipe name"
        />
        <input
          type="text"
          value={localRecipe.thumbnail}
          onChange={(event) => setLocalRecipe({...localRecipe, 'thumbnail': event.target.value})}
          placeholder="Thumbnail URL"
        />
        <h3>Ingredients</h3>
        <ul>
          <li>test</li>
          <li>test2</li>
        </ul>
        <textarea
          value={localRecipe.ingredients}
          onChange={(event) => setLocalRecipe({...localRecipe, 'ingredients': event.target.value})}
          placeholder="Ingredients"
        />
        <h3>Directions</h3>
        <textarea
          value={localRecipe.instructions}
          onChange={(event) => setLocalRecipe({...localRecipe, 'instructions': event.target.value})}
          placeholder="Instructions"
        />
        <div>
          <button type="submit">Submit</button>
          <button onClick={handleCancel}>Cancel</button>
        </div>
      </form>
    </div>
  );
};

export default RecipeDialog;