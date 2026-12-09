package recipe_app

import (
	recipe_dom "food/internal/modules/recipe/domain"
	"testing"
	"time"

	"github.com/google/uuid"
	"github.com/stretchr/testify/assert"
)

var (
	updateNow     = time.Date(2026, 12, 9, 13, 0, 0, 0, time.UTC)
	saltUuid      = uuid.MustParse("4d35f8d4-16d2-4d95-b974-fe84fd7ca601")
	saltName      = "salt"
	saltBaseUnit  = recipe_dom.Gram
	saltCreatedAt = time.Date(2026, 12, 9, 12, 0, 0, 0, time.UTC)

	tomatoUuid      = uuid.MustParse("ad3635f2-d87c-4f7c-83a6-9b8846eaaba2")
	tomatoName      = "tomato"
	tomatoBaseUnit  = recipe_dom.Piece
	tomatoCreatedAt = time.Date(2026, 12, 9, 12, 0, 1, 0, time.UTC)

	ingredientSalt = CreateIngredientCmd{
		Name:        saltName,
		BaseUnit:    saltBaseUnit,
		WorkspaceId: workspaceUuid,
	}

	ingredientTomato = CreateIngredientCmd{
		Name:        tomatoName,
		BaseUnit:    tomatoBaseUnit,
		WorkspaceId: workspaceID,
	}

	userUuid      = uuid.MustParse("89a9525a-0e49-4e1b-9990-a5042ca19c00")
	workspaceUuid = uuid.MustParse("b1b9f832-b233-48db-8738-fb1908ba7a91")

	expectedSavedIngredient = recipe_dom.NewIngredient(saltUuid, saltName, recipe_dom.BaseUnit(saltBaseUnit), workspaceUuid, saltCreatedAt)
)

func TestCreateIngredient(t *testing.T) {
	t.Run("should create a ingredient", func(t *testing.T) {
		td := NewTestDriver(t).SetNextUuid(saltUuid).SetNextNows(saltCreatedAt)
		createdIngredient, err := td.CreateIngredient(workspaceUuid, ingredientSalt)

		assert.Nil(t, err)
		assert.Equal(t, expectedSavedIngredient, createdIngredient)

		savedIngredients := td.SavedIngredients()
		assert.Len(t, savedIngredients, 1)
		assert.Equal(t, expectedSavedIngredient, savedIngredients[saltUuid])
	})
	t.Run("should not create a duplicate ingredient", func(t *testing.T) {
		td := NewTestDriver(t)
		td.SetNextUuid(saltUuid)
		td.CreateIngredient(workspaceUuid, ingredientSalt)
		_, err := td.CreateIngredient(workspaceUuid, ingredientSalt)

		assert.Contains(t, err.Error(), ErrIngredientAlreadyExists.Error())
		assert.Contains(t, err.Error(), saltName)
	})
}

func TestGetIngredientById(t *testing.T) {
	t.Run("should not get the ingredient", func(t *testing.T) {
		td := NewTestDriver(t)

		ingredientId := uuid.New()
		getIngredientByIdCmd := GetIngredientByIdCmd{
			WorkspaceId:  workspaceUuid,
			IngredientId: ingredientId,
		}
		_, err := td.GetIngredientById(workspaceUuid, getIngredientByIdCmd)

		assert.Contains(t, err.Error(), recipe_dom.ErrIngredientNotFound.Error())
		assert.Contains(t, err.Error(), ingredientId.String())

	})
	t.Run("should get the ingredient ", func(t *testing.T) {
		td := NewTestDriver(t)
		td.SetNextUuids(saltUuid, tomatoUuid).SetNextNows(saltCreatedAT, tomatoCreatedAT)
		createdIngredient, _ := td.CreateIngredient(workspaceUuid, ingredientSalt)
		td.CreateIngredient(workspaceUuid, ingredientTomato)

		getIngredientByIdCmd := GetIngredientByIdCmd{
			WorkspaceId:  workspaceUuid,
			IngredientId: createdIngredient.Id(),
		}
		found, err := td.GetIngredientById(workspaceUuid, getIngredientByIdCmd)

		expectedIngredient := recipe_dom.NewIngredient(saltUuid, ingredientSalt.Name, ingredientSalt.BaseUnit, workspaceUuid, saltCreatedAt)
		assert.Nil(t, err)
		assert.Equal(t, td.SavedIngredients()[createdIngredient.Id()], found)

		assert.Equal(t, expectedIngredient, found)
	})
}

func TestSearchIngredient(t *testing.T) {
	td := NewTestDriver(t)
	td.SetNextUuids(saltUuid, tomatoUuid)
	td.CreateIngredient(workspaceUuid, ingredientSalt)
	td.CreateIngredient(workspaceUuid, ingredientTomato)

	searchFilter := recipe_dom.IngredientFilter{
		Name: tomatoName,
	}
	found, err := td.Search(workspaceUuid, workspaceUuid, searchFilter)
	assert.Nil(t, err)
	assert.Equal(t, td.SavedIngredients()[tomatoUuid], found)
}

func TestUpdateIngredient(t *testing.T) {
	falseIdingredientCmd := UpdateIngredientCmd{
		WorkspaceId: workspaceID,
		Id:          saltUuid,
		CreateIngredientCmd: CreateIngredientCmd{
			Name:     tomatoName,
			BaseUnit: tomatoBaseUnit,
		},
	}

	t.Run("cannot get the ingredient", func(t *testing.T) {
		workspaceId := falseIdingredientCmd.WorkspaceId
		td := NewTestDriver(t).GivenIngredients(recipe_dom.NewIngredient(saltUuid, saltName, saltBaseUnit, workspaceId, saltCreatedAt))
		td.GivenIngredientRepoErrors(true, false)

		_, err := td.UpdateIngredient(workspaceId, falseIdingredientCmd)
		//
		assert.Contains(t, err.Error(), recipe_dom.ErrIngredientNotFound.Error())
		assert.Contains(t, err.Error(), falseIdingredientCmd.Id.String())

	})

	t.Run("should not update ingredient", func(t *testing.T) {
		workspaceId := falseIdingredientCmd.WorkspaceId
		td := NewTestDriver(t).GivenIngredients(recipe_dom.NewIngredient(saltUuid, saltName, saltBaseUnit, workspaceId, saltCreatedAt))
		td.GivenIngredientRepoErrors(false, true)

		_, err := td.UpdateIngredient(workspaceId, falseIdingredientCmd)
		assert.Contains(t, err.Error(), recipe_dom.ErrIngredientCouldNotBeUpdated.Error())
		assert.Contains(t, err.Error(), falseIdingredientCmd.Id.String())
	})

	t.Run("should update ingredient", func(t *testing.T) {
		workspaceId := falseIdingredientCmd.WorkspaceId
		ingId := falseIdingredientCmd.Id
		td := NewTestDriver(t).GivenIngredients(recipe_dom.NewIngredient(ingId, saltName, saltBaseUnit, workspaceId, saltCreatedAt)).SetNextNows(updateNow)

		td.GivenIngredientRepoErrors(false, false)

		updatedIngredient, err := td.UpdateIngredient(workspaceId, falseIdingredientCmd)
		expectedIngredient := recipe_dom.NewIngredient(ingId, tomatoName, tomatoBaseUnit, workspaceId, saltCreatedAt)
		expectedIngredient.SetUpdatedAt(updateNow)

		assert.Nil(t, err)
		assert.Equal(t, expectedIngredient, updatedIngredient)

		assert.Len(t, td.SavedIngredients(), 1)
		assert.Equal(t, expectedIngredient, td.SavedIngredients()[ingId])
	})

}

func TestDeleteIngredient(t *testing.T) {
	td := NewTestDriver(t).GivenIngredients(expectedSavedIngredient)

	err := td.DeleteIngredient(workspaceUuid, tomatoSauceID)
	assert.Contains(t, err.Error(), recipe_dom.ErrIngredientNotFound.Error())
	assert.Contains(t, err.Error(), tomatoSauceID.String())

	err = td.DeleteIngredient(expectedSavedIngredient.WorkspaceId(), expectedSavedIngredient.Id())

	assert.Nil(t, err)
	deletedIngredient := td.GetDeletedLastIngredient()

	assert.Equal(t, expectedSavedIngredient, deletedIngredient)

}
