"use client";

import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  MenuItem,
  Select,
  Stack,
  TextField,
  InputLabel,
  Alert
} from "@mui/material";
import {
  CreateIngredientForm,
  createIngredientSchema,
} from "./create-ingredient";
import { useRecipeStore } from "@/presentation/state-manager/providers/recipeProvider";
import { BaseUnit } from "@/modules/recipe/domain/baseUnit";
import { useShallow } from "zustand/shallow";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";

export function CreateIngredientFormComponent() {
  const { saveIngredient, error } = useRecipeStore(
    useShallow((state) => ({
      saveIngredient: state.saveIngredient,
      error: state.error,
    })),
  );
  const { selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
    })),
  );

  const form = useForm<CreateIngredientForm>({
    resolver: zodResolver(createIngredientSchema),
    defaultValues: {
      name: "",
      baseUnit: BaseUnit.Kg,
    },
  });

  const onSubmit = async (values: CreateIngredientForm) => {
    if (!selectedWorkspace) {
      return;
    }
    await saveIngredient({ workspace: selectedWorkspace, ...values });
  };

  return (
    <form onSubmit={form.handleSubmit(onSubmit)}>
      <Stack
        spacing={3}
        sx={{
          p: 2,
          gap: 1,
          alignItems: "center",
          borderTop: "1px solid",
          borderColor: "divider",
        }}
      >
        <div>
          <TextField {...form.register("name")} variant="filled" label="Name" />
          {form.formState.errors.name && (
            <p>{form.formState.errors.name.message}</p>
          )}
        </div>

        <Box
          sx={{
            overflow: "auto",
            height: "100%",
            display: "flex",
            flexDirection: "column",
          }}
        >
          <Controller
            name="baseUnit"
            control={form.control}
            render={({ field, fieldState }) => (
              <>
                <Stack direction="row" spacing={4}>
                  <InputLabel id="base-unit-label">Unit</InputLabel>
                  <Select
                    labelId="base-unit-label"
                    id="base-unit"
                    label="Unit"
                    {...field}
                  >
                    <MenuItem value={BaseUnit.Kg}>Kilogram</MenuItem>
                    <MenuItem value={BaseUnit.Gram}>Gram</MenuItem>
                    <MenuItem value={BaseUnit.Liter}>Liter</MenuItem>
                    <MenuItem value={BaseUnit.Ml}>Milliliter</MenuItem>
                  </Select>
                </Stack>
                {fieldState.error && <p>{fieldState.error.message}</p>}
              </>
            )}
          />
        </Box>

        <Box
          sx={{
            overflow: "auto",
            height: "100%",
            display: "flex",
            margin: "1rem",
            flexDirection: "column",
          }}
        >
          <Button variant="contained" type="submit">
            Create ingredient
          </Button>
        </Box>
        {error && <Alert severity="error">{error}</Alert>}
      </Stack>
    </form>
  );
}
