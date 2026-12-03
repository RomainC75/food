import { AxiosInstance } from "axios";
import { httpErrorMessage } from "./http-client";
import { Workspace } from "../domain/workspace";
import { Overview, Overviews } from "../domain/overviews";
import { OverviewResDto } from "@/modules/dtos/res/overview-res";


const OVERVIEW_URL = "overview";

export class HttpOverviews implements Overviews {
  constructor(private http: AxiosInstance) {}

  async get(workspace: Workspace): Promise<Overview> {
    try {
      const { data } = await this.http.get<OverviewResDto>(`/workspace/${workspace.id}/${OVERVIEW_URL}`);
      return {
        recipeQty: data.recipe_qty,
        ingredientQty: data.ingredient_qty
      }as Overview;
    } catch (error) {
      throw new Error(httpErrorMessage(error, "Could not get the overview"));
    }
  }
}
