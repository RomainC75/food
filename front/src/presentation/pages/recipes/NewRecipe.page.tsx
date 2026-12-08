import {
  Ingredient,
  RecipeIngredient,
} from "@/modules/recipe/domain/Ingredient";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import {
  Alert,
  Autocomplete,
  Box,
  Button,
  Snackbar,
  TextField,
} from "@mui/material";
import type { GridRowId, GridRowSelectionModel } from "@mui/x-data-grid";
import React, { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { Quantity } from "@/modules/recipe/domain/quantity";
import DeleteIcon from "@mui/icons-material/Delete";
import NewIngredientGrid from "@/presentation/components/recipes/NewIngredientDataGrid";
import { Workspace } from "@/modules/auth/domain/workspace";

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
  const [newRecipeName, setNewRecipeName] = useState<string>("");

  // ---------------------

  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );
  const { ingredients, fetchIngredients, createRecipe } = useRecipeStore(
    useShallow((state) => ({
      ingredients: state.ingredients,
      fetchIngredients: state.fetchIngredients,
      createRecipe: state.createRecipe,
    })),
  );
  // -----------------------
  useEffect(() => {
    if (!selectedWorkspace) {
      return;
    }
    fetchIngredients(selectedWorkspace.id);
  }, [fetchIngredients, selectedWorkspace]);

  // --------- METHODS --------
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
    console.log("VALIDATE RECIPE : ", newRecipeName,newRecipeIngredients);
    if (!selectedWorkspace){ 
      console.log("no selected workspace !")
      return 
    }
    createRecipe(newRecipeName, newRecipeIngredients, selectedWorkspace);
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

  const handleRecipeNameChange = (e: React.ChangeEvent<HTMLTextAreaElement | HTMLInputElement>) =>{
    const name = e.target.value;
    setNewRecipeName(name);
  }

  // ------------ COMPONENT ----------
  return (
    <div className="RecipePage flex w-full flex-col">
      <h2>AddIngredient</h2>
      <Box
        component="form"
        sx={{ m: 1, width: "100%", display: "flex", justifyContent: "center" }}
        noValidate
        autoComplete="off"
      >
        <TextField
          id="outlined-basic"
          label="Recipe Name"
          variant="outlined"
          className="max-w-2xs"
          onChange={handleRecipeNameChange}
          value={newRecipeName}
        />
      </Box>

      <Box>
        <Autocomplete
          options={ingredients}
          getOptionLabel={(option) => option.name}
          renderInput={(params) => <TextField {...params} label="Ingredient" />}
          onInputChange={handleInputChange}
        />
      </Box>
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
