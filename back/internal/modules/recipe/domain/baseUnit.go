package recipe_dom

type BaseUnit string

const (
	Piece BaseUnit = "piece"

	Liter      BaseUnit = "l"
	MilliLiter BaseUnit = "ml"

	Kilo BaseUnit = "kg"
	Gram BaseUnit = "g"
)

type Unit BaseUnit
