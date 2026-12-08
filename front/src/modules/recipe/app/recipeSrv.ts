import { Workspace } from "@/modules/auth/domain/workspace";
import { RecipeIngredient } from "../domain/Ingredient";
import { NewRecipe, Recipe, RecipeListItem } from "../domain/recipe";
import { Recipes } from "../domain/recipes";

export class RecipeSrv {
    constructor(private recipes: Recipes){}
    
    create(recipeName: string, ingredients: RecipeIngredient[], workspace: Workspace): Promise<Recipe>{
        const newRecipe = new NewRecipe(workspace.id, recipeName, ingredients);
        return this.recipes.create(newRecipe)
    }

    getList(workspaceId: string): Promise<RecipeListItem[]>{
        return this.recipes.getList(workspaceId)
    }
}