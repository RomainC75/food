import { Ingredient } from '@/modules/recipe/domain/Ingredient';
import { useAuthStore } from '@/presentation/state-manager/providers/authProvider';
import { useRecipeStore } from '@/presentation/state-manager/providers/recipeProvider';
import Box from '@mui/material/Box';
import type { GridColDef } from '@mui/x-data-grid';
import { DataGrid } from '@mui/x-data-grid';
import { useEffect } from 'react';
import { useShallow } from 'zustand/shallow';

const columns: GridColDef<Ingredient>[] = [
  {
    field: 'name',
    headerName: 'Name',
    width: 150,
    editable: true,
  },
  {
    field: 'baseUnit',
    headerName: 'Base unit',
    width: 150,
    editable: true,
  },
];



export default function IngredientsGrid() {
    const { ingredients } = useRecipeStore(
      useShallow((state) => ({
        ingredients: state.ingredients,
      })),
    );

    useEffect(()=>{
      console.log("ingreidnets :", ingredients)
    }, [ingredients])
  return (
    <Box sx={{ height: 400, width: '100%' }}>
      <DataGrid
        rows={ingredients}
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
