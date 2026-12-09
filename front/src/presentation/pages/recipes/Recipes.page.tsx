"use client"
import RecipesGrid from "@/presentation/components/recipes/RecipesGrid";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { Urls } from "@/presentation/variables";
import { Button } from "@mui/material";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";

const RecipesPage = () => {
  const router = useRouter();
  const { fetchRecipes } = useRecipeStore(
    useShallow((state) => ({
      fetchIngredients: state.fetchIngredients,
      fetchRecipes: state.fetchRecipes,
    })),
  );
  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );

  useEffect(() => {
    if (selectedWorkspace) {
      console.log("-> selecte", selectedWorkspace);
      fetchRecipes(selectedWorkspace.id);
    }
  }, [selectedWorkspace, fetchRecipes]);

  const pushNewRecipePage = ()=>{
    router.push(Urls.newRecipe)
  }

  return (
    <div className="RecipePage flex w-full flex-col">
      <div className="flex w-full justify-between">
        <h1>Your Recipes</h1>
        <Button variant="contained" onClick={pushNewRecipePage}>
          Add Recipe
        </Button>
        
      </div>
        <RecipesGrid/>
    </div>
  );
};

export default RecipesPage;
