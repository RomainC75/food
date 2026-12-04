import { BaseUnit } from "@/modules/recipe/domain/baseUnit";

export type IngredientResDto = {
    id: string;
    name: string;
    base_unit: BaseUnit;
    workspace_id: string;
}