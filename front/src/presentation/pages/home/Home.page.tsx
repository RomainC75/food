"use client";

import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";

const HomePage = () => {
  const { connectedUser, selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      connectedUser: state.connectedUser,
      selectedWorkspace: state.selectedWorkspace,
    })),
  );
  const { getOverview, overview } = useRecipeStore(
    useShallow((state) => ({
      getOverview: state.getOverview,
      overview: state.overview,
    })),
  );

  useEffect(() => {
    if (!selectedWorkspace) {
      return;
    }
    getOverview(selectedWorkspace);
  }, [getOverview, selectedWorkspace]);

  if (!connectedUser) {
    return <div>No user Connected</div>;
  }

  return (
    <div>
      <h1>Hello {connectedUser.email}</h1>
      <main className="flex flex-1 w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <div>
          Ingredient Quantity : 
          {overview?.ingredientQty}
        </div>
        <div>
          Recipe Quantity : 
          {overview?.recipeQty}
        </div>
      </main>
    </div>
  );
};

export default HomePage;
