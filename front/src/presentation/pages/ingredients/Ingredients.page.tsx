import { CreateIngredientFormComponent } from "@/presentation/components/ingredients/createIngredient/CreateIngredient";
import IngredientsGrid from "@/presentation/components/ingredients/IngredientsGrid";
import { BasicModal } from "@/presentation/components/modals/Modal";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { Button } from "@mui/material";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/shallow";

const IngredientsPage = () => {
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

  return (
    <div className="IngredientPage flex w-full flex-col">
      <div className="flex w-full justify-between">
        <h1>Your Ingredients</h1>
        <Button variant="contained" onClick={() => setShowModal(true)}>
          Add Ingredient
        </Button>
        <BasicModal show={showModal} setShow={setShowModal} title={"Create a new ingredient"}>
          <CreateIngredientFormComponent/>
        </BasicModal>
      </div>
      {/* <IngredientsList /> */}
      <IngredientsGrid/>
    </div>
  );
};

export default IngredientsPage;
