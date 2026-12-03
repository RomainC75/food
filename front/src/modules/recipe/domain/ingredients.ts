import { Ingredient, NewIngredient } from "./Ingredient"

export interface Ingredients {
    create(ingredient: NewIngredient): Promise<Ingredient>;
    getList(workspaceId: string): Promise<Ingredient[]>;
    // update(ingredient: Ingredient): Promise<Ingredient>;
    // delete(workspace: string, id: string): Promise<void>;
}


