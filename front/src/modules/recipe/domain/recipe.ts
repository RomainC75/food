import { RecipeIngredient } from "./Ingredient";

export type RecipeListItem ={
    id: string;
    workspaceId: string;
    name: string;
}

export class NewRecipe {
  constructor(public readonly workspaceId: string, public readonly name: string, public readonly ingredients: RecipeIngredient[]){
  }

};

export class Recipe extends NewRecipe{
    constructor(public readonly id: string, workspaceId: string, name: string, ingredients: RecipeIngredient[]){
        super(workspaceId, name, ingredients);

    }
}
