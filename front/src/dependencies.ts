import { InMemUuidGen } from "@/modules/shared/infra/in-mem-uuidGen";
import { Uuids } from "@/modules/shared/domain/uuid";
import { AuthGateway } from "@/modules/auth/domain/authGateway";
import { SessionEvents } from "@/modules/auth/domain/sessionEvents";
import { InMemAuthGateway } from "@/modules/auth/infra/in-mem-authGateway";
import { HttpAuthGateway } from "@/modules/auth/infra/http-authGateway";
import { HttpWorkspaces } from "@/modules/auth/infra/http-workspaces";
import { InMemWorkspaces } from "@/modules/auth/infra/in-mem-workspaces";
import { createHttpClient } from "@/modules/auth/infra/http-client";
import { InMemTokenStorage } from "@/modules/auth/infra/in-mem-tokenStorage";
import { LocalStorageTokenStorage } from "@/modules/auth/infra/localStorage-tokenStorage";
import { AuthSrv } from "@/modules/auth/app/authSrv";
import { WorkspaceSrv } from "@/modules/auth/app/workspaceSrv";
import { Ingredients } from "@/modules/recipe/domain/ingredients";
import { InMemIngredients } from "@/modules/recipe/infra/in-mem-ingredients";
import { IngredientSrv } from "@/modules/recipe/app/ingredientSrv";
import { Ingredient } from "@/modules/recipe/domain/Ingredient";
import { IngredientPlain } from "@/modules/recipe/init/ingredient.init";
import { OverviewSrv } from "./modules/auth/app/overviewSrv";
import { Overviews } from "./modules/auth/domain/overviews";
import { HttpOverviews } from "./modules/auth/infra/http-overviews";
import { HttpIngredients } from "./modules/recipe/infra/http-ingredients";
import { RecipeSrv } from "./modules/recipe/app/recipeSrv";
import { Recipes } from "./modules/recipe/domain/recipes";
import { HttpRecipes } from "./modules/recipe/infra/http-recipes";

export type Dependencies = {
  uuidGen: Uuids;
  authGateway: AuthGateway;
  authSrv: AuthSrv;
  workspaceSrv: WorkspaceSrv;
  ingredients: Ingredients;
  ingredientSrv: IngredientSrv;
  overviews: Overviews;
  overviewSrv: OverviewSrv;
  recipes: Recipes;
  recipeSrv: RecipeSrv;
};

export const createAppDependencies = (): Dependencies => {
  const sessionEvents = new SessionEvents();
  const tokenStorage = new LocalStorageTokenStorage();
  tokenStorage.onRemovedInOtherTab(() => sessionEvents.emitSessionExpired());

  const http = createHttpClient({
    tokenStorage,
    onSessionExpired: () => sessionEvents.emitSessionExpired(),
  });

  const uuidGen = new InMemUuidGen();
  const authGateway = new HttpAuthGateway(http);
  const httpIngredients = new HttpIngredients(http);

  const overviews = new HttpOverviews(http);
  const overviewSrv = new OverviewSrv(overviews);

  const recipes = new HttpRecipes(http);
  const recipeSrv = new RecipeSrv(recipes);

  return {
    uuidGen,
    authGateway,
    authSrv: new AuthSrv(authGateway, tokenStorage, sessionEvents),
    workspaceSrv: new WorkspaceSrv(new HttpWorkspaces(http)),
    ingredients: httpIngredients,
    ingredientSrv: new IngredientSrv(httpIngredients),
    overviews,
    overviewSrv,
    recipes,
    recipeSrv,
  };
};

// ======================  TEST  =========================
// =======================================================

export type TestDependenciesOptions = {
  isUsersSlow?: boolean;
  isResponseError?: boolean;
  isUserUnverified?: boolean;
  isWrongPassword?: boolean;
  isSessionExpired?: boolean;
  initPlainIngredients?: IngredientPlain[];
};

export type TestDependencies = {
  sessionEvents: SessionEvents;
  tokenStorage: InMemTokenStorage;
  uuidGen: InMemUuidGen;
  authGateway: InMemAuthGateway;
  authSrv: AuthSrv;
  workspaces: InMemWorkspaces;
  workspaceSrv: WorkspaceSrv;
  ingredients: InMemIngredients;
  ingredientSrv: IngredientSrv;
  // recipes: Recipes;
  // recipeSrv: RecipeSrv;
};

export const createTestDependencies = (
  opts: TestDependenciesOptions = {},
): TestDependencies => {
  const sessionEvents = new SessionEvents();
  const tokenStorage = new InMemTokenStorage();
  const uuidGen = new InMemUuidGen();
  const authGateway = new InMemAuthGateway(uuidGen, !!opts.isUsersSlow)
    .setIsResponseError(!!opts.isResponseError)
    .setIsUserUnverified(!!opts.isUserUnverified)
    .setIsWrongPassword(!!opts.isWrongPassword)
    .setIsSessionExpired(!!opts.isSessionExpired);
  const workspaces = new InMemWorkspaces(uuidGen);
  const ingredients = new InMemIngredients(
    uuidGen,
    (opts.initPlainIngredients ?? []).map(
      (ip) => new Ingredient(ip.id, ip.name, ip.baseUnit, ip.workspaceId),
    ),
  );


  return {
    sessionEvents,
    tokenStorage,
    uuidGen,
    authGateway,
    authSrv: new AuthSrv(authGateway, tokenStorage, sessionEvents),
    workspaces,
    workspaceSrv: new WorkspaceSrv(workspaces),
    ingredients,
    ingredientSrv: new IngredientSrv(ingredients),
  };
};
