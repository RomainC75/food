import { OverviewSrv } from "@/modules/auth/app/overviewSrv";
import { Overview } from "@/modules/auth/domain/overviews";
import { Workspace } from "@/modules/auth/domain/workspace";
import { IngredientSrv } from "@/modules/recipe/app/ingredientSrv";
import { RecipeSrv } from "@/modules/recipe/app/recipeSrv";
import { BaseUnit } from "@/modules/recipe/domain/baseUnit";
import { Ingredient, RecipeIngredient } from "@/modules/recipe/domain/Ingredient";
import { RecipeListItem } from "@/modules/recipe/domain/recipe";
import { createStore } from "zustand/vanilla";

export interface RecipeState {
  ingredients: Ingredient[];
  recipes: RecipeListItem[];
  loading: boolean;
  error: string | null;
  overview: Overview | null;

  fetchIngredients: (workspaceId: string) => Promise<void>;
  saveIngredient: ({name, baseUnit, workspace}: {name: string, baseUnit: BaseUnit, workspace: Workspace}) => Promise<void>;
  getOverview: (workspace: Workspace) => Promise<void>;
  createRecipe:  (recipeName: string, ingredients: RecipeIngredient[], workspace: Workspace) => Promise<void>;
  fetchRecipes: (workspaceId: string) => Promise<void>;
}

export const setRecipeStore = (
  ingredientSrv: IngredientSrv,
  recipeSrv: RecipeSrv,
  overviewSrv: OverviewSrv,
) => {
  return createStore<RecipeState>()((set, get) => ({
    ingredients: [],
    recipes: [],
    loading: false,
    error: null,
    overview: null,

    fetchIngredients: async (workspaceId: string) => {
      set({
        loading: true,
        error: null,
      });

      try {
        const ingredients = await ingredientSrv.getList(workspaceId);
        set({
          ingredients,
          loading: false,
        });
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error
            ? error.message
            : "Unknown error",
        });
      }
    },

    fetchRecipes: async (workspaceId: string) => {
      set({
        loading: true,
        error: null,
      });

      try {
        const recipes = await recipeSrv.getList(workspaceId);
        set({
          recipes,
          loading: false,
        });
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error
            ? error.message
            : "Unknown error",
        });
      }
    },

    saveIngredient: async (newIngredient: {name: string, baseUnit: BaseUnit, workspace: Workspace}) => {
      if(!newIngredient.workspace){
        return
      }
      set({
        loading: true,
        error: null,
      });
      
      try {
        const createdIngredient = await ingredientSrv.create(newIngredient);
        set((state)=>({
              ingredients: [...state.ingredients, createdIngredient],
              loading: false
            })
        )
      } catch (error) {
        set({
          loading: false,
          error: error instanceof Error
            ? error.message
            : "Unknown error",
        });
      }
    },
    getOverview: async(workspace: Workspace) => {
      const overview = await overviewSrv.get(workspace)
      set({
        overview,
      })
    },

    createRecipe:  async(recipeName: string, ingredients: RecipeIngredient[], workspace: Workspace) => {
      console.log("-create recipe store")
      const res = await recipeSrv.create(recipeName, ingredients, workspace)
      console.log("->>> RECIPE CREATED ", res)
    }
  }));
};

export type RecipeStoreApi = ReturnType<typeof setRecipeStore>;