import { BaseUnit, Unit } from "@/modules/recipe/domain/baseUnit";

export type RecipeResDto = {
    id: string;
    name: string;
    ingredients: RecipeIngredientResDto[];
    workspace_id: string;
}

export type RecipeIngredientResDto = {
    ingredient_id: string;
    name: string;
    base_unit: BaseUnit;
    workspace_id: string;
    quantity: {
        count: number;
        unit: Unit,
    }
}