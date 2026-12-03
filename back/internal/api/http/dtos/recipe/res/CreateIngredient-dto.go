package dto_recipe_res

import (
	recipe_dom "food/internal/modules/recipe/domain"

	"github.com/google/uuid"
)

type IngredientCreatedDTO struct {
	Id          uuid.UUID           `json:"id"`
	Name        string              `json:"name"`
	BaseUnit    recipe_dom.BaseUnit `json:"base_unit"`
	WorkspaceId uuid.UUID           `json:"workspace_id"`
}

func ToIngredientDto(ingredientList []*recipe_dom.Ingredient) []IngredientCreatedDTO {
	iDtos := make([]IngredientCreatedDTO, 0, len(ingredientList))
	for _, i := range ingredientList {
		iDto := IngredientCreatedDTO{
			Id:          i.Id(),
			Name:        i.Name(),
			BaseUnit:    i.BaseUnit(),
			WorkspaceId: i.WorkspaceId(),
		}
		iDtos = append(iDtos, iDto)
	}
	return iDtos
}
