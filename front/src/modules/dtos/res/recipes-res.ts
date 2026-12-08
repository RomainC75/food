import { BaseUnit, Unit } from "@/modules/recipe/domain/baseUnit";

export type RecipeBasicResDto = {
    id: string;
    name: string;
    workspace_id: string;
}

export type RecipeResDto = RecipeBasicResDto & {
    ingredients: RecipeIngredientResDto[];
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