"use client";

import {
  createContext,
  useContext,
  ReactNode,
  useState,
} from "react";

import { useStore } from "zustand";
import { RecipeStoreApi, setRecipeStore } from "@/presentation/state-manager/stores/recipe.store";
import { IngredientSrv } from "@/modules/recipe/app/ingredientSrv";
import { OverviewSrv } from "@/modules/auth/app/overviewSrv";

export const IngredientStoreContext = createContext<RecipeStoreApi | null>(null);

export function RecipeProvider({
  children,
  ingredientSrv,
  overviewSrv
}: {
  children: ReactNode;
  ingredientSrv: IngredientSrv;
  overviewSrv: OverviewSrv;
}) {
  const [store] = useState(() => setRecipeStore(ingredientSrv, overviewSrv));
  return (
    <IngredientStoreContext.Provider value={store}>
      {children}
    </IngredientStoreContext.Provider>
  );
}

export function useRecipeStore<T>(
  selector: (state: ReturnType<RecipeStoreApi["getState"]>) => T
): T {
  const store = useContext(IngredientStoreContext);

  if (!store) {
    throw new Error("RecipeStore provider is missing");
  }

  return useStore(store, selector);
}