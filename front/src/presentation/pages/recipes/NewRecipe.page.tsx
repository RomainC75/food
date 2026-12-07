import {
  Ingredient,
  RecipeIngredient,
} from "@/modules/recipe/domain/Ingredient";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { Alert, Autocomplete, Box, Button, Snackbar, TextField } from "@mui/material";
import type {
  GridRowId,
  GridRowSelectionModel,
} from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { Quantity } from "@/modules/recipe/domain/quantity";
import DeleteIcon from "@mui/icons-material/Delete";
import NewIngredientGrid from "@/presentation/components/recipes/NewIngredientDataGrid";

const NewRecipePage = () => {
  const [ingredient, setIngredient] = useState<Ingredient | null>(null);
  const [newRecipeIngredients, setNewRecipeIngredients] = useState<
    RecipeIngredient[]
  >([]);
  const [selectedRecipeIngredient, setSelectedRecipeIngredient] = useState<
    GridRowId[] | null
  >(null);
  const [isDuplicateIngredient, setIsDuplicateIngredient] =
    useState<boolean>(false);

  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );
  const { ingredients, fetchIngredients } = useRecipeStore(
    useShallow((state) => ({
      ingredients: state.ingredients,
      fetchIngredients: state.fetchIngredients,
    })),
  );

  useEffect(() => {
    if (!selectedWorkspace) {
      return;
    }
    fetchIngredients(selectedWorkspace.id);
  }, [fetchIngredients, selectedWorkspace]);

  const handleInputChange = async (_: React.SyntheticEvent, value: string) => {
    const found = ingredients.find((i) => i.name === value);
    if (!found) {
      setIngredient(null);
      return;
    }
    setIngredient(found);
  };

  const handleAddIngredientToRecipe = () => {
    if (!ingredient) {
      return;
    }
    if (newRecipeIngredients.find((nri) => nri.Id === ingredient.Id)) {
      setIsDuplicateIngredient(true);
      return;
    }
    const qty = Quantity.create(0, ingredient.baseUnit);
    setNewRecipeIngredients([
      ...newRecipeIngredients,
      RecipeIngredient.fromIngredient(ingredient, qty),
    ]);
  };

  const handleValidateRecipe = () => {
    console.log("VALIDATE RECIPE : ", newRecipeIngredients);
  };

  const onSelectChange = (e: GridRowSelectionModel) => {
    const selectedIds = Array.from(e.ids);
    setSelectedRecipeIngredient(selectedIds);
  };

  const handleRowUpdate = (updated: RecipeIngredient) => {
    setNewRecipeIngredients((list) =>
      list.map((ri) => (ri.Id === updated.Id ? updated : ri)),
    );
  };

  const onDeleteRows = () => {
    if (!selectedRecipeIngredient) {
      return;
    }
    setNewRecipeIngredients(
      newRecipeIngredients.filter(
        (ri) => !selectedRecipeIngredient.some((id) => id === ri.Id),
      ),
    );
  };

  return (
    <div className="RecipePage flex w-full flex-col">
      <h2>AddIngredient</h2>
      <Autocomplete
        options={ingredients}
        getOptionLabel={(option) => option.name}
        renderInput={(params) => <TextField {...params} label="Ingredient" />}
        onInputChange={handleInputChange}
      />
      <Box
        sx={{
          display: "flex",
          flexDirection: "row-reverse",
        }}
      >
        <Button onClick={handleAddIngredientToRecipe} disabled={!ingredient}>
          Add Ingredient
        </Button>
      </Box>
      <NewIngredientGrid
        newRecipeIngredients={newRecipeIngredients}
        onSelectChange={onSelectChange}
        onRowUpdate={handleRowUpdate}
      />
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
        }}
      >
        <DeleteIcon onClick={onDeleteRows} />
        <Button onClick={handleValidateRecipe}>Validate Recipe</Button>
      </Box>

      <Snackbar
        open={isDuplicateIngredient}
        autoHideDuration={4000}
        onClose={() => setIsDuplicateIngredient(false)}
      >
        <Alert severity="error" onClose={() => setIsDuplicateIngredient(false)}>
          duplicate Ingredient
        </Alert>
      </Snackbar>
    </div>
  );
};

export default NewRecipePage;
