import { createStore } from "zustand/vanilla";
import { Ingredient, NewIngredient } from "@/modules/recipe/domain/Ingredient";
import { IngredientSrv } from "@/modules/recipe/app/ingredientSrv";
import { Recipe } from "@/modules/recipe/domain/recipe";
import { OverviewSrv } from "@/modules/auth/app/overviewSrv";
import { Overview } from "@/modules/auth/domain/overviews";
import { Workspace } from "@/modules/auth/domain/workspace";
import { BaseUnit } from "@/modules/recipe/domain/baseUnit";

export interface RecipeState {
  ingredients: Ingredient[];
  recipes: Recipe[];
  loading: boolean;
  error: string | null;
  overview: Overview | null;

  fetchIngredients: () => Promise<void>;
  saveIngredient: ({name, baseUnit, workspace}: {name: string, baseUnit: BaseUnit, workspace: Workspace}) => Promise<void>;
  getOverview: (workspace: Workspace) => Promise<void>;
}

export const setRecipeStore = (
  ingredientSrv: IngredientSrv,
  overviewSrv: OverviewSrv,
) => {
  return createStore<RecipeState>()((set, get) => ({
    ingredients: [],
    recipes: [],
    loading: false,
    error: null,
    overview: null,

    fetchIngredients: async () => {
      set({
        loading: true,
        error: null,
      });

      try {
        const ingredients = await ingredientSrv.getList();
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

    saveIngredient: async ({name, baseUnit, workspace}: {name: string, baseUnit: BaseUnit, workspace: Workspace}) => {
      if(!workspace){
        return
      }
      const newIngredient = new NewIngredient(name, baseUnit, workspace.id)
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
  }));
};

export type RecipeStoreApi = ReturnType<typeof setRecipeStore>;