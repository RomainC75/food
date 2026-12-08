import { NewRecipe, Recipe, RecipeListItem } from "./recipe"

export interface Recipes {
    create(recipe: NewRecipe): Promise<Recipe>
    getList(workspace: string): Promise<RecipeListItem[]>
    // Update(recipe: Recipe): Promise<Recipe>
    // Delete(id: string): Promise<void>
}



