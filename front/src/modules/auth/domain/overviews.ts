import { Workspace } from "./workspace";

export type Overview = {
    recipeQty: number;
    ingredientQty: number;
} 

export interface Overviews {
    get(workspace: Workspace): Promise<Overview>
}