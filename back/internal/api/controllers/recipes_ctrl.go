package ctrl

import (
	dto_recipe_req "food/internal/api/http/dtos/recipe/req"
	dto_recipe_res "food/internal/api/http/dtos/recipe/res"
	"food/internal/api/http/mappers"
	req_extractor "food/internal/api/http/req-extractor"
	recipe_app "food/internal/modules/recipe/application"
	platform_http "food/internal/platform/http"
	json_utils "food/utils/json"
	"net/http"
)

type RecipeCtrl struct {
	recipeSrv *recipe_app.RecipeSrv
}

func NewRecipeCtrl(recipeSrv *recipe_app.RecipeSrv) *RecipeCtrl {
	return &RecipeCtrl{
		recipeSrv: recipeSrv,
	}
}

func (rctrl *RecipeCtrl) GetList(w http.ResponseWriter, r *http.Request) {
	workspaceId, ok := platform_http.GetWorkspaceIdFromContext(r.Context())
	if !ok {
		http.Error(w, req_extractor.ErrUnableToExtractTheWorspace.Error(), http.StatusBadRequest)
		return
	}
	recipeList, err := rctrl.recipeSrv.GetList(r.Context(), workspaceId)
	if err != nil {
		http.Error(w, err.Error(), http.StatusInternalServerError)
		return
	}

	json_utils.JsonResponse(w, dto_recipe_res.ToRecipeListDtoRes(recipeList), http.StatusCreated)
}

func (rctrl *RecipeCtrl) Create(w http.ResponseWriter, r *http.Request) {
	req, status, err := req_extractor.WorkspaceRequestExtractor[dto_recipe_req.CreateRecipeDto](r)
	if err != nil {
		http.Error(w, err.Error(), status)
		return
	}

	cmd := mappers.ToRecipeCreateCmd(req.WorkspaceId, req.Dto)
	newRecipe, err := rctrl.recipeSrv.Create(r.Context(), cmd)

	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	json_utils.JsonResponse(w, newRecipe, http.StatusCreated)
}

func (rctrl *RecipeCtrl) Update(w http.ResponseWriter, r *http.Request) {
	req, status, err := req_extractor.WorkspaceRequestExtractor[dto_recipe_req.UpdateRecipeDto](r)
	if err != nil {
		http.Error(w, err.Error(), status)
		return
	}

	cmd := mappers.ToRecipeUpdateCmd(req.WorkspaceId, req.Dto)
	newRecipe, err := rctrl.recipeSrv.Update(r.Context(), cmd)

	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	json_utils.JsonResponse(w, newRecipe, http.StatusCreated)
}

// func (rctrl *RecipeCtrl) Delete(w http.ResponseWriter, r *http.Request) {
// 	ingredientUuid, err := uuid.Parse(r.PathValue("ingredient-id"))
// 	if err != nil {
// 		http.Error(w, err.Error(), http.StatusBadRequest)
// 		return
// 	}
