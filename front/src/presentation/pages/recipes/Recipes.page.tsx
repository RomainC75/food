"use client"
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";
import { CreateIngredientFormComponent } from "@/presentation/components/ingredients/createIngredient/CreateIngredient";
import {BasicModal} from "@/presentation/components/modals/Modal";
import { useRouter } from "next/navigation";
import { Urls } from "@/presentation/variables";

const RecipesPage = () => {
  const router = useRouter();
  const [showModal, setShowModal] = useState<boolean>(false);
  const { fetchIngredients } = useRecipeStore(
    useShallow((state) => ({
      fetchIngredients: state.fetchIngredients,
    })),
  );
  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );

  useEffect(() => {
    if (!showModal && selectedWorkspace) {
      console.log("-> selecte", selectedWorkspace);
      fetchIngredients(selectedWorkspace.id);
    }
  }, [showModal, selectedWorkspace, fetchIngredients]);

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
        <BasicModal show={showModal} setShow={setShowModal} title={"Create a new Recipe"}>
          <CreateIngredientFormComponent/>
        </BasicModal>
      </div>
      
    </div>
  );
};

export default RecipesPage;
