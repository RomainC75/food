package dto_overview_res

type GetOverviewResDto struct {
	RecipeQty     uint `json:"recipe_qty"`
	IngredientQty uint `json:"ingredient_qty"`
}
