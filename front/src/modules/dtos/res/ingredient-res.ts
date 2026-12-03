import { BaseUnit } from "@/modules/recipe/domain/baseUnit";

export type IngredientResDto = {
    id: string;
    name: string;
    baseUnit: BaseUnit;
    workspaceId: string;
}