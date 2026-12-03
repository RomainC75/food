import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { Box, List, ListItem, ListItemText } from "@mui/material";
import React from "react";
import { useShallow } from "zustand/shallow";

const NoIngredientFound = "No Ingredient found";

const IngredientsList = () => {
  const { ingredients, loading, error } = useRecipeStore(
    useShallow((state) => ({
      ingredients: state.ingredients,
      loading: state.loading,
      error: state.error,
    })),
  );

  if (loading) return <p>Loading recipes...</p>;

  if (error) return <p>Error: {error}</p>;

  if (ingredients.length == 0) {
    return <div>{NoIngredientFound}</div>;
  }
  return (
    <div className="IngredientsList">
      <Box
        sx={{
          maxHeight: 300,
          overflowY: "auto",
        }}
      >
        <List>
          {ingredients.map((ing, index) => (
            <ListItem key={ing.Id + index}>
              <ListItemText primary={ing.name} />
              <ListItemText primary={ing.baseUnit} />
            </ListItem>
          ))}
        </List>
      </Box>
    </div>
  );
};

export default IngredientsList;
