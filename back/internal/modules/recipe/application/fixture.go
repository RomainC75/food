package recipe_app

import (
	recipe_dom "food/internal/modules/recipe/domain"
	"time"

	"github.com/google/uuid"
)

// IDs are immutable, so sharing them is safe.
var (
	saltID          = uuid.MustParse("55d03b43-82cb-46bd-8645-fa66e88bb996")
	saltCreatedAT   = time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)
	pastaID         = uuid.MustParse("90cc7659-912a-460a-bf9e-fb04c1f9c08c")
	pastaCreatedAT  = time.Date(2026, 12, 9, 12, 0, 1, 0, time.UTC)
	tomatoSauceID   = uuid.MustParse("ab618a4c-e2c7-4e34-ad1f-4fe88d2e98f9")
	tomatoCreatedAT = time.Date(2026, 12, 9, 12, 0, 2, 0, time.UTC)
	recipeID        = uuid.MustParse("d9578476-6f71-498b-9e49-c90bab2f6004")

	workspaceID = uuid.MustParse("b1b9f832-b233-48db-8738-fb1908ba7a91")
)

const (
	recipeName    = "salt pasta"
	recipeNewName = "tomato pasta"
)

// Ingredients are pointers (mutable), so every test gets its own copy.
func saltIngredient() *recipe_dom.Ingredient {
	return recipe_dom.NewIngredient(saltID, "salt", recipe_dom.Gram, workspaceID, saltCreatedAT)
}
func pastaIngredient() *recipe_dom.Ingredient {
	return recipe_dom.NewIngredient(pastaID, "pasta", recipe_dom.Kilo, workspaceID, pastaCreatedAT)
}
func tomatoSauceIngredient() *recipe_dom.Ingredient {
	return recipe_dom.NewIngredient(tomatoSauceID, "tomato sauce", recipe_dom.Kilo, workspaceID, tomatoCreatedAT)
}

func allIngredients() []*recipe_dom.Ingredient {
	return []*recipe_dom.Ingredient{saltIngredient(), pastaIngredient(), tomatoSauceIngredient()}
}

// -- requests --

func createSaltPastaReq() CreateRecipeCmd {
	return CreateRecipeCmd{
		WorkspaceId: workspaceID,
		Name:        recipeName,
		Ingredients: []IngredientBasicInfo{
			{saltID, 5, recipe_dom.Gram},
			{pastaID, 500, recipe_dom.Gram},
		},
	}
}

// updateReq builds an update of recipeID with the new name and the given lines.
func updateReq(workspaceId uuid.UUID, lines ...IngredientBasicInfo) UpdateRecipeCmd {
	return UpdateRecipeCmd{
		WorkspaceId: workspaceId,
		Id:          recipeID,
		Name:        recipeNewName,
		Ingredients: lines,
	}
}

// -- expected domain models (explicit, no mutation of other fixtures) --

func expectedSaltPasta() *recipe_dom.Recipe {
	r := recipe_dom.NewRecipe(workspaceID, recipeID, recipeName)
	r.AddIngredient(saltIngredient(), recipe_dom.MustNewQuantity(5, recipe_dom.Gram))
	r.AddIngredient(pastaIngredient(), recipe_dom.MustNewQuantity(500, recipe_dom.Gram))
	return r
}

func expectedTomatoPasta() *recipe_dom.Recipe {
	r := recipe_dom.NewRecipe(workspaceID, recipeID, recipeNewName)
	r.AddIngredient(pastaIngredient(), recipe_dom.MustNewQuantity(500, recipe_dom.Gram))
	r.AddIngredient(tomatoSauceIngredient(), recipe_dom.MustNewQuantity(100, recipe_dom.Gram))
	return r
}
