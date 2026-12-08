import { BaseUnit } from "./baseUnit";

export class Quantity {
    static create(amount: number, unit: BaseUnit): Quantity{
        if (amount < 0){
            throw new Error("Quantity cannot be negative");
        }
        return new Quantity(amount, unit);
    }

    private constructor(
        public readonly amount: number, 
        public readonly unit: BaseUnit
    ){}

    isQuantityCompatible(other: Quantity): boolean{
        if(this.unit == BaseUnit.Piece){
            if(other.unit != BaseUnit.Piece){
                return false
            }
        } else if (this.unit == BaseUnit.Gram || this.unit == BaseUnit.Kg){
            if (other.unit != BaseUnit.Gram && other.unit != BaseUnit.Kg){
                return false
            }
        } else if (this.unit == BaseUnit.Liter || this.unit == BaseUnit.Ml){
            if (other.unit != BaseUnit.Liter && other.unit != BaseUnit.Ml){
                return false
            }
        }
        return true
    }

    static isValidAmount(amount: number): boolean{
        return Number.isFinite(amount) && amount>=0
    }

    isPositive(): boolean{
        return this.amount > 0
    }
}