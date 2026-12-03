package ctrl

import (
	recipe_app "food/internal/modules/recipe/application"
	platform_http "food/internal/platform/http"
	json_utils "food/utils/json"
	"net/http"
)

type OverviewCtrl struct {
	overviewSrv *recipe_app.OverviewSrv
}

func NewOverviewCtrl(overviewSrv *recipe_app.OverviewSrv) *OverviewCtrl {
	return &OverviewCtrl{
		overviewSrv: overviewSrv,
	}
}

func (rctrl *OverviewCtrl) Get(w http.ResponseWriter, r *http.Request) {
	workspaceId, ok := platform_http.GetWorkspaceIdFromContext(r.Context())
	if !ok {
		http.Error(w, "bad workspace", http.StatusBadRequest)
		return
	}

	counts, err := rctrl.overviewSrv.Get(r.Context(), workspaceId)

	if err != nil {
		http.Error(w, err.Error(), http.StatusBadRequest)
		return
	}

	res := recipe_app.GetOverviewRes{
		RecicesQty:    counts.RecicesQty,
		IngredientQty: counts.IngredientQty,
	}

	json_utils.JsonResponse(w, res, http.StatusCreated)
}
