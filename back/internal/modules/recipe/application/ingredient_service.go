package recipe_app

import (
	"context"
	"errors"
	"fmt"
	recipe_dom "food/internal/modules/recipe/domain"
	shared_domain "food/internal/shared/domain"

	"github.com/google/uuid"
)

var (
	ErrCouldNotGetWorkspaceId  = "ingredient / could not get workdspaceId"
	ErrIngredientAlreadyExists = errors.New("ingredient already exists")
)

type CreateIngredientCmd struct {
	WorkspaceId uuid.UUID
	Name        string
	BaseUnit    recipe_dom.BaseUnit
}

type GetIngredientByIdCmd struct {
	WorkspaceId  uuid.UUID
	IngredientId uuid.UUID
}
type UpdateIngredientCmd struct {
	WorkspaceId uuid.UUID
	Id          uuid.UUID
	CreateIngredientCmd
}

type DeleteIngredientCmd struct {
	WorkspaceId uuid.UUID
	Id          uuid.UUID
}

// ======================

type IngredientSrv struct {
	timeGen     shared_domain.DateTime
	uuidGen     shared_domain.Uuids
	ingredients recipe_dom.Ingredients
}

func NewIngredientSrv(timeGen shared_domain.DateTime, uuidGen shared_domain.Uuids, ingredients recipe_dom.Ingredients) *IngredientSrv {
	return &IngredientSrv{
		timeGen:     timeGen,
		uuidGen:     uuidGen,
		ingredients: ingredients,
	}
}

func (is *IngredientSrv) Create(ctx context.Context, cmd CreateIngredientCmd) (*recipe_dom.Ingredient, error) {
	exists, err := is.ingredients.ExistsByName(ctx, cmd.WorkspaceId, cmd.Name)
	if err != nil {
		return nil, err
	}

	if exists {
		return nil, fmt.Errorf("%w : %s", ErrIngredientAlreadyExists, cmd.Name)
	}

	ingredient := recipe_dom.NewIngredient(is.uuidGen.Generate(), cmd.Name, cmd.BaseUnit, cmd.WorkspaceId, is.timeGen.Now())
	err = is.ingredients.Save(ctx, ingredient)
	return ingredient, err
}

func (is *IngredientSrv) Search(ctx context.Context, workspaceId uuid.UUID, f recipe_dom.IngredientFilter) (*recipe_dom.Ingredient, error) {
	return is.ingredients.Search(ctx, workspaceId, f)
}

func (is *IngredientSrv) GetById(ctx context.Context, cmd GetIngredientByIdCmd) (*recipe_dom.Ingredient, error) {
	return is.ingredients.GetById(ctx, cmd.WorkspaceId, cmd.IngredientId)

}

func (is *IngredientSrv) Update(ctx context.Context, cmd UpdateIngredientCmd) (*recipe_dom.Ingredient, error) {
	found, err := is.ingredients.GetById(ctx, cmd.WorkspaceId, cmd.Id)

	if err != nil {
		return nil, err
	}
	now := is.timeGen.Now()
	if cmd.Name != "" {
		found.SetName(cmd.Name, now)
	}
	if cmd.BaseUnit != "" {
		found.SetBaseUnit(cmd.BaseUnit, now)
	}
	err = is.ingredients.Update(ctx, cmd.WorkspaceId, found)
	return found, err
}

func (is *IngredientSrv) DeleteById(ctx context.Context, cmd DeleteIngredientCmd) error {
	return is.ingredients.DeleteById(ctx, cmd.WorkspaceId, cmd.Id)

}

func (is *IngredientSrv) GetList(ctx context.Context, workspaceId uuid.UUID) ([]*recipe_dom.Ingredient, error) {
	return is.ingredients.GetList(ctx, workspaceId)
}
