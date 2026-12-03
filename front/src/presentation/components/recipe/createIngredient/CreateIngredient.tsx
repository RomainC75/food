"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Input } from "../../shadcn/input";
import { Button } from "@mui/material";
import {
  CreateIngredientForm,
  createIngredientSchema,
} from "./create-ingredient";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { BaseUnit } from "@/modules/recipe/domain/baseUnit";
import { useShallow } from "zustand/shallow";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";

export function CreateIngredientFormComponent() {
  const { saveIngredient } = useRecipeStore(
    useShallow((state) => ({
      saveIngredient: state.saveIngredient,
    })),
  );
  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );

  const form = useForm<CreateIngredientForm>({
    resolver: zodResolver(createIngredientSchema),
    defaultValues: {
      name: "",
      baseUnit: BaseUnit.Kg,
    },
  });

  const onSubmit = async (values: CreateIngredientForm) => {
    if (!selectedWorkspace) {
      return;
    }
    console.log("é- saveIngredients")
    saveIngredient({ workspace: selectedWorkspace, ...values });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <div>
        <label>Name</label>
        <Input {...form.register("name")} />
        {form.formState.errors.name && (
          <p>{form.formState.errors.name.message}</p>
        )}
      </div>

      <div>
        <label>Unit</label>
        <select {...form.register("baseUnit")}>
          <option value="kg">Kilogram</option>
          <option value="g">Gram</option>
          <option value="l">Liter</option>
          <option value="ml">Milliliter</option>
          <option value="unit">Unit</option>
        </select>
      </div>

      <Button variant="contained" type="submit">
        Create ingredient
      </Button>
    </form>
  );
}
