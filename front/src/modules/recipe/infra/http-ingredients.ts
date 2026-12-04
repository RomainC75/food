import { Ingredient, NewIngredient } from "../domain/Ingredient";
import { Ingredients } from "../domain/ingredients";
import { AxiosInstance } from "axios";
import { IngredientResDto } from "@/modules/dtos/res/ingredient-res";
import { httpErrorMessage } from "@/modules/auth/infra/http-client";

const URL = "ingredients";
export class HttpIngredients implements Ingredients {
  constructor(private http: AxiosInstance) {}

  async create(newIngredient: NewIngredient): Promise<Ingredient> {
    try {
      const { data } = await this.http.post<IngredientResDto>(
        `/workspace/${newIngredient.workspaceId}/${URL}`,
        {
          name: newIngredient.name,
          base_unit: newIngredient.baseUnit,
        },
      );
      console.log("-> data : ", data)
      return new Ingredient(
        data.id,
        data.name,
        data.base_unit,
        data.workspace_id,
      );
    } catch (error) {
      throw new Error(
        httpErrorMessage(error, "Could not create the ingredient"),
      );
    }
  }

  async getList(workspaceId: string): Promise<Ingredient[]> {
    try {
      const { data } = await this.http.get<IngredientResDto[]>(
        `/workspace/${workspaceId}/${URL}`,
      );
      return data.map(
        (iDto) =>
          new Ingredient(iDto.id, iDto.name, iDto.base_unit, iDto.workspace_id),
      );
    } catch (error) {
      throw new Error(
        httpErrorMessage(
          error,
          `Could not get this ingredients in workspace : ${workspaceId}`,
        ),
      );
    }
  }
}
