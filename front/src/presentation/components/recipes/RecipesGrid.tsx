import { RecipeListItem } from '@/modules/recipe/domain/recipe';
import { useRecipeStore } from '@/presentation/state-manager/providers/recipeProvider';
import Box from '@mui/material/Box';
import type { GridColDef } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useShallow } from 'zustand/shallow';

const columns: GridColDef<RecipeListItem>[] = [
  {
    field: 'name',
    headerName: 'Name',
    width: 150,
    editable: true,
  },
];

export default function RecipesGrid() {
    const { recipes } = useRecipeStore(
      useShallow((state) => ({
        recipes: state.recipes,
      })),
    );

    useEffect(()=>{
      console.log("recipes :", recipes)
    }, [recipes])

  if (!recipes){
    return(
      <div>Please Load recipes</div>
    )
  }
  return (
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={recipes}
        columns={columns}
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}
        checkboxSelection
        disableRowSelectionOnClick
      />
    </Box>
  );
}
