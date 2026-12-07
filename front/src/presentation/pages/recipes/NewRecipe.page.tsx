import { BasicModal } from '@/presentation/components/modals/Modal'
import AddIngredient from '@/presentation/components/recipes/AddIngredient';
import AddIngredientModal from '@/presentation/components/recipes/AddIngredient.modal';
import { Button } from '@mui/material'
import React, { useState } from 'react'

const NewRecipePage = () => {
    const [showModal, setShowModal] = useState<boolean>(false);
  return (
    <div className="RecipePage flex w-full flex-col">
      <div className="flex w-full justify-between">
        <h1>Your Recipes</h1>
        <Button variant="contained" onClick={()=>setShowModal(true)}>
          Add Ingredient
        </Button>
        <BasicModal show={showModal} setShow={setShowModal} title={"Create a new Recipe"}>
          <AddIngredient/>
        </BasicModal>
      </div>
      
    </div>
  )
}

export default NewRecipePage