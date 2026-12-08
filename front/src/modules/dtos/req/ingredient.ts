import { BaseUnit } from "@/modules/recipe/domain/baseUnit";
import { RecipeIngredient } from "@/modules/recipe/domain/Ingredient";

export type NewRecipeIngredientDto = {
  id: string;
  count: number;
  unit: BaseUnit;
};

export const toNewRecipeIngredientDto = (
  ingredient: RecipeIngredient,
): NewRecipeIngredientDto => {
  return {
    id: ingredient.Id,
    count: ingredient.Quantity.amount,
    unit: ingredient.Quantity.unit,
  };
};
