import { RecipeIngredient } from "../domain/Ingredient";
import { AxiosInstance } from "axios";
import { httpErrorMessage } from "@/modules/auth/infra/http-client";
import { Recipes } from "../domain/recipes";
import { NewRecipe, Recipe } from "../domain/recipe";
import { toNewRecipeIngredientDto } from "@/modules/dtos/req/ingredient";
import { RecipeResDto } from "@/modules/dtos/res/recipes-res";

const URL = "recipes";
export class HttpRecipes implements Recipes {
  constructor(private http: AxiosInstance) {}

  async create(recipe: NewRecipe): Promise<Recipe> {
    try {
      const { data } = await this.http.post<RecipeResDto>(
        `/workspace/${recipe.workspaceId}/${URL}`,
        {
          name: recipe.name,
          ingredients: recipe.ingredients.map(i=>toNewRecipeIngredientDto(i)),
        },
      );
      console.log("-> httpRecipes : data : ", data)
      
      return new Recipe(
        data.id,
        data.workspace_id,
        data.name,
        // ! VERIFY
        data.ingredients as unknown as RecipeIngredient[],
      );
    } catch (error) {
      throw new Error(
        httpErrorMessage(error, "Could not create the ingredient"),
      );
    }
  }


}
