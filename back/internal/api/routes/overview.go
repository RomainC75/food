package routes

import (
	ctrl "food/internal/api/controllers"
	middw "food/internal/api/middlewares"
	idaccess_app "food/internal/modules/id-access/application"
	recipe_app "food/internal/modules/recipe/application"
	recipe_dom "food/internal/modules/recipe/domain"

	"github.com/go-chi/chi/v5"
)

func ConnectOverviewRoutes(r chi.Router, userSrv *idaccess_app.UserSrv, overviewSrv *recipe_app.OverviewSrv, authorizer recipe_dom.WorkspaceAuthorizer) {
	userCtrl := ctrl.NewIdAccessCtrl(userSrv)
	overviewCtrl := ctrl.NewOverviewCtrl(overviewSrv)
	r.Route("/workspace/{workspaceId}/overview", func(r chi.Router) {
		r.Use(userCtrl.Verify)
		r.Use(middw.WorkspaceMiddleware(authorizer))

		r.Get("/", overviewCtrl.Get)
	})
}
