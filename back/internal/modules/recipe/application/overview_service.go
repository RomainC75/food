package recipe_app

import (
	"context"
	recipe_dom "food/internal/modules/recipe/domain"

	"github.com/google/uuid"
)

type GetOverviewRes struct {
	IngredientQty uint
	RecicesQty    uint
}

type OverviewSrv struct {
	ingredients recipe_dom.Ingredients
	recipes     recipe_dom.Recipes
}

func NewOverviewSrv(i recipe_dom.Ingredients, r recipe_dom.Recipes) *OverviewSrv {
	return &OverviewSrv{
		ingredients: i,
		recipes:     r,
	}
}

func (rSrv *OverviewSrv) Get(ctx context.Context, workspaceUuid uuid.UUID) (GetOverviewRes, error) {
	ingredientsQty, err := rSrv.ingredients.GetQuantity(ctx, workspaceUuid)
	if err != nil {
		return GetOverviewRes{}, err
	}
	recipeQty, err := rSrv.recipes.GetQuantity(ctx, workspaceUuid)
	if err != nil {
		return GetOverviewRes{}, err
	}
	return GetOverviewRes{
		IngredientQty: uint(ingredientsQty),
		RecicesQty:    uint(recipeQty),
	}, nil

}
