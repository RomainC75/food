import {
  RecipeIngredient,
} from "@/modules/recipe/domain/Ingredient";
import { Quantity } from "@/modules/recipe/domain/quantity";
import { Alert, Box, Snackbar } from "@mui/material";
import type { GridColDef, GridRowSelectionModel } from "@mui/x-data-grid";
import { DataGrid } from "@mui/x-data-grid";
import { useState } from "react";

const columns: GridColDef<RecipeIngredient>[] = [
  {
    field: "name",
    headerName: "Name",
    width: 150,
    editable: false,
  },
  {
    field: "baseUnit",
    headerName: "Base unit",
    width: 150,
    editable: false,
  },
  {
    field: "quantityAmount",
    headerName: "Quantity",
    type: "number",
    width: 150,
    editable: true,
    preProcessEditCellProps: ({ props }) => ({
      ...props,
      error: !Quantity.isValidAmount(props.value),
    }),
    valueGetter: (_v, row) => row.quantityAmount,
  },
];

type NewIngredientGridProp = {
  newRecipeIngredients: RecipeIngredient[];
  onSelectChange: (model: GridRowSelectionModel) => void;
  onRowUpdate: (updated: RecipeIngredient) => void;
};

export default function NewIngredientGrid({
  newRecipeIngredients,
  onSelectChange,
  onRowUpdate,
}: NewIngredientGridProp) {
  const [editError, setEditError] = useState<string | null>(null);
  return (
    <Box sx={{ height: 400, width: "100%" }}>
      <DataGrid
        rows={newRecipeIngredients}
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
        onRowSelectionModelChange={(model) => onSelectChange(model)}
        processRowUpdate={(newRow, oldRow) => {
          const updated = oldRow.withQuantityAmount(
            Number(newRow.quantityAmount),
          ); 
          onRowUpdate(updated); // renvoyer au parent
          return updated;
        }}
        onProcessRowUpdateError={(e) => setEditError(e.message)}
      />
      <Snackbar
        open={!!editError}
        autoHideDuration={4000}
        onClose={() => setEditError(null)}
      >
        <Alert severity="error" onClose={() => setEditError(null)}>
          {editError}
        </Alert>
      </Snackbar>
    </Box>
  );
}

