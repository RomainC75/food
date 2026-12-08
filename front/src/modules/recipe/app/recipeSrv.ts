import { Workspace } from "@/modules/auth/domain/workspace";
import { BaseUnit } from "../domain/baseUnit";
import { Ingredient, NewIngredient, RecipeIngredient } from "../domain/Ingredient";
import { Ingredients } from "../domain/ingredients";
import { Recipes } from "../domain/recipes";
import { NewRecipe, Recipe } from "../domain/recipe";

export class RecipeSrv {
    constructor(private recipes: Recipes){}
    
    create(recipeName: string, ingredients: RecipeIngredient[], workspace: Workspace): Promise<Recipe>{
        const newRecipe = new NewRecipe(workspace.id, recipeName, ingredients);
        return this.recipes.create(newRecipe)
    }

}