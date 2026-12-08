package recipe_app

import (
	"context"
	"errors"
	"fmt"
	recipe_dom "food/internal/modules/recipe/domain"
	shared_domain "food/internal/shared/domain"
	"strings"

	"github.com/google/uuid"
)

var (
	ErrAddingIngredients       = errors.New("error adding ingredients")
	ErrIngredientsNotFound     = errors.New("ingredients not found")
	ErrWrongUnit               = errors.New("wrong unit")
	ErrWrongQuantity           = errors.New("wrong quantity")
	OtherError                 = errors.New("other error")
	ErrCouldNotDuplicateRecipe = errors.New("error cannot duplicate recipe")
)

type IngredientBasicInfo struct {
	Id   uuid.UUID
	Qty  float32
	Unit recipe_dom.BaseUnit
}

type CreateRecipeCmd struct {
	WorkspaceId uuid.UUID
	Name        string
	Ingredients []IngredientBasicInfo
}

type UpdateRecipeCmd struct {
	WorkspaceId uuid.UUID
	Id          uuid.UUID
	Name        string
	Ingredients []IngredientBasicInfo
}

type ErrIngredientNotFound struct {
	IngredientNotFound []IngredientBasicInfo
	WrongUnit          []IngredientBasicInfo
	WrongQuantity      []IngredientBasicInfo
	OtherError         []IngredientBasicInfo
}

func (einf *ErrIngredientNotFound) Error() string {
	fullStr := &strings.Builder{}
	if len(einf.IngredientNotFound) > 0 {
		compileErrorMessage(einf.IngredientNotFound, fullStr, ErrIngredientsNotFound.Error())
	}
	if len(einf.WrongUnit) > 0 {
		compileErrorMessage(einf.WrongUnit, fullStr, ErrWrongUnit.Error())
	}
	if len(einf.WrongQuantity) > 0 {
		compileErrorMessage(einf.WrongQuantity, fullStr, ErrWrongQuantity.Error())
	}
	if len(einf.OtherError) > 0 {
		compileErrorMessage(einf.OtherError, fullStr, OtherError.Error())
	}
	return fmt.Sprintf("%s : %s", ErrAddingIngredients, fullStr.String())
}

func compileErrorMessage(slc []IngredientBasicInfo, b *strings.Builder, errMessage string) {
	ids := make([]string, 0, len(slc))
	for _, bI := range slc {
		ids = append(ids, bI.Id.String())
	}
	nfStrList := fmt.Sprintf("%s : %s", errMessage, strings.Join(ids, " , "))
	b.Write([]byte(nfStrList + " | "))
}

func (einf *ErrIngredientNotFound) IsError() bool {
	return len(einf.IngredientNotFound) > 0 || len(einf.WrongUnit) > 0 || len(einf.WrongQuantity) > 0
}

type RecipeSrv struct {
	uuidGen     shared_domain.Uuids
	ingredients recipe_dom.Ingredients
	recipes     recipe_dom.Recipes
}

func NewRecipeSrv(uuidGen shared_domain.Uuids, i recipe_dom.Ingredients, r recipe_dom.Recipes) *RecipeSrv {
	return &RecipeSrv{
		uuidGen:     uuidGen,
		ingredients: i,
		recipes:     r,
	}
}

func (rSrv *RecipeSrv) GetList(ctx context.Context, workspaceId uuid.UUID) ([]*recipe_dom.Recipe, error) {
	return rSrv.recipes.GetList(ctx, workspaceId)
}

func (rSrv *RecipeSrv) Create(ctx context.Context, cmd CreateRecipeCmd) (*recipe_dom.Recipe, error) {
	_, err := rSrv.recipes.GetByName(ctx, cmd.WorkspaceId, cmd.Name)

	if err == nil {
		return nil, fmt.Errorf("%w : %s", ErrCouldNotDuplicateRecipe, cmd.Name)
	}

	errINF := ErrIngredientNotFound{
		IngredientNotFound: make([]IngredientBasicInfo, 0, len(cmd.Ingredients)),
		WrongUnit:          make([]IngredientBasicInfo, 0, len(cmd.Ingredients)),
	}

	recipe := recipe_dom.NewRecipe(cmd.WorkspaceId, rSrv.uuidGen.Generate(), cmd.Name)

	for _, bi := range cmd.Ingredients {
		i, err := rSrv.ingredients.GetById(ctx, cmd.WorkspaceId, bi.Id)
		if errors.Is(err, recipe_dom.ErrIngredientNotFound) {
			errINF.IngredientNotFound = append(errINF.IngredientNotFound, bi)
			continue
		}
		qty, err := recipe_dom.NewQuantity(bi.Qty, bi.Unit)
		if err != nil {
			errINF.WrongUnit = append(errINF.WrongUnit, bi)
			continue
		}
		err = recipe.AddIngredient(i, qty)
		if err != nil {
			errINF.OtherError = append(errINF.WrongUnit, bi)
		}
	}

	if len(errINF.IngredientNotFound) != 0 || len(errINF.WrongUnit) != 0 {
		return nil, &errINF
	}
	err = rSrv.recipes.Create(ctx, recipe)
	return recipe, err
}

func (rSrv *RecipeSrv) Update(ctx context.Context, cmd UpdateRecipeCmd) (*recipe_dom.Recipe, error) {
	errINF := &ErrIngredientNotFound{
		IngredientNotFound: make([]IngredientBasicInfo, 0, len(cmd.Ingredients)),
		WrongUnit:          make([]IngredientBasicInfo, 0, len(cmd.Ingredients)),
	}
	// get
	foundRecipe, err := rSrv.recipes.GetById(ctx, cmd.WorkspaceId, cmd.Id)

	if err != nil {
		return nil, err
	}
	foundRecipe.SetName(cmd.Name)
	foundRecipe.DeleteAllIngredients()

	for _, bi := range cmd.Ingredients {
		foundIngredient, err := rSrv.ingredients.GetById(ctx, cmd.WorkspaceId, bi.Id)
		if err != nil {
			errINF.IngredientNotFound = append(errINF.IngredientNotFound, bi)
			continue
		}
		qty, err := recipe_dom.NewQuantity(bi.Qty, bi.Unit)
		if err != nil {
			errINF.WrongQuantity = append(errINF.WrongQuantity, bi)
			continue
		}
		err = foundRecipe.AddIngredient(foundIngredient, qty)
		if err != nil {
			errINF.WrongUnit = append(errINF.WrongUnit, bi)
		}
	}
	if errINF.IsError() {
		return nil, errINF
	}
	err = rSrv.recipes.Update(ctx, foundRecipe)
	return foundRecipe, err
}

func (rSrv *RecipeSrv) Delete(ctx context.Context, workspaceId uuid.UUID, id uuid.UUID) error {
	return rSrv.recipes.Delete(ctx, workspaceId, id)
}
