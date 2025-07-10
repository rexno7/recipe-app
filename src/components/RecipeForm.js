import React, { useState } from 'react';

const RecipeForm = ({ recipe, onUpdateRecipe, onClose }) => {
  const [localRecipe, setLocalRecipe] = useState(recipe);

//   useEffect(() => {
//     setRecipe(initialRecipe);
//   }, [initialRecipe]);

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
      <h2>Add a new recipe</h2>
      <input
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
      <textarea
        value={localRecipe.ingredients}
        onChange={(event) => setLocalRecipe({...localRecipe, 'ingredients': event.target.value})}
        placeholder="Ingredients"
      />
      <textarea
        value={localRecipe.instructions}
        onChange={(event) => setLocalRecipe({...localRecipe, 'instructions': event.target.value})}
        placeholder="Instructions"
      />
      <button type="submit">Submit</button>
    </form>
    <button onClick={handleCancel}>Cancel</button>
    </div>
  );
};

export default RecipeForm;