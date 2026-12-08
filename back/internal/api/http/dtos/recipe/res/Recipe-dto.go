package dto_recipe_res

import (
	recipe_dom "food/internal/modules/recipe/domain"

	"github.com/google/uuid"
)

type RecipeDtoRes struct {
	Id          uuid.UUID `json:"id"`
	Name        string    `json:"name"`
	WorkspaceId uuid.UUID `json:"workspace_id"`
}

type RecipeIngredientRes struct {
	Id    uuid.UUID `json:"id"`
	Name  string    `json:"name"`
	Unit  uuid.UUID `json:"unit"`
	Count float32   `json:"count"`
}

func ToRecipeListDtoRes(recipes []*recipe_dom.Recipe) []RecipeDtoRes {
	recipesDto := make([]RecipeDtoRes, 0, len(recipes))
	for _, r := range recipes {
		rdr := RecipeDtoRes{
			Id:          r.Id(),
			Name:        r.Name(),
			WorkspaceId: r.WorkspaceId(),
		}
		recipesDto = append(recipesDto, rdr)
	}
	return recipesDto
}
