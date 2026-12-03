import { Workspace } from "@/modules/auth/domain/workspace";
import { BaseUnit } from "../domain/baseUnit";
import { Ingredient, NewIngredient } from "../domain/Ingredient";
import { Ingredients } from "../domain/ingredients";

export class IngredientSrv {
    constructor(private ingredients: Ingredients){}
    
    create({name, baseUnit, workspace}: {name: string, baseUnit: BaseUnit, workspace: Workspace}): Promise<Ingredient>{
        const newIngredients = new NewIngredient(name, baseUnit, workspace.id)
        return this.ingredients.create(newIngredients)
    }

    getList(workspaceId: string): Promise<Ingredient[]>{
        return this.ingredients.getList(workspaceId)
    }
}