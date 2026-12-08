export const BaseUnit =  {
  Piece : "piece",
  Liter : "l",
  Ml : "ml",
  Kg : "kg",
  Gram : "g",
} as const;

export const Unit = {
  ...BaseUnit,
} as const;

export type BaseUnit = typeof BaseUnit[keyof typeof BaseUnit];
export type Unit = typeof Unit[keyof typeof Unit];