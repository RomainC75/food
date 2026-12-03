import { BaseUnit } from "./baseUnit";

export class NewIngredient {
  constructor(
    public readonly name: string,
    public readonly baseUnit: BaseUnit, 
    public readonly workspaceId: string
  ) {}
  
  setName(name: string): NewIngredient {
    return new NewIngredient(name, this.baseUnit, this.workspaceId);
  }

  setBaseUnit(baseUnit: BaseUnit): NewIngredient {
    return new NewIngredient(this.name, baseUnit, this.workspaceId)
  }

  isSameWorkspace(workspaceId: string): boolean {
    return this.workspaceId === workspaceId;
  }

  isQtyValid(qty: { unit: BaseUnit }): boolean {
    const family = Object.values(BaseUnit).find((units) => units === this.baseUnit);
    return family ? family.includes(qty.unit) : true;
  }

  export(){
    return {
      name: this.name,
      baseUnit: this.baseUnit,
      workspaceId: this.workspaceId,
    }
  }
}

export class Ingredient extends NewIngredient{
  constructor(
    private id: string, 
    name: string,
    baseUnit: BaseUnit, 
    workspaceId: string) {
      super(name, baseUnit, workspaceId)
  }

  get Id(): string{
    return this.id;
  }

  static fromNewIngredient(id: string, newIngredient: NewIngredient): Ingredient{
    const {
      name, baseUnit, workspaceId
    } = newIngredient.export()
    return new Ingredient(id, name, baseUnit, workspaceId);
  }
}
