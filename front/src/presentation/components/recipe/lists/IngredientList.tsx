"use client"
import { useRecipeStore } from '@/presentation/state-manager/providers/recipeProvider';
import React, { useEffect } from 'react'
import { useShallow } from "zustand/react/shallow";

export const NoIngredientFound = "no ingredient found, create a new one"

const IngredientListGARBAGE = () => {
    const { ingredients, loading, error } = useRecipeStore(
      useShallow((state) => ({
        ingredients: state.ingredients,
        loading: state.loading,
        error: state.error,
      }))
    );
    const fetchRecipes = useRecipeStore(
      (state) => state.fetchIngredients
    );
  
    useEffect(() => {
      fetchRecipes();
    }, [fetchRecipes]);
  
    if (loading) return <p>Loading recipes...</p>;
  
    if (error) return <p>Error: {error}</p>;

    if (ingredients.length == 0) {
      return (
        <div>
          {NoIngredientFound}   
        </div>
      )
    }
  
  return (
    <div>
      <div>
        {ingredients.map((ing, index)=>
          <div key={index}>
            <div> id : {ing.Id}</div>
            <div> name : {ing.Name}</div>
            <div> unit : {ing.BaseUnit}</div>
          </div>
        )}
      </div>
    </div>
  )
}

export default IngredientListGARBAGE