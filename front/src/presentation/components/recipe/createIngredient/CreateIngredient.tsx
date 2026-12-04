"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Box,
  Button,
  Input,
  MenuItem,
  Select,
  Stack,
  TextField,
  InputLabel,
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
  const { saveIngredient } = useRecipeStore(
    useShallow((state) => ({
      saveIngredient: state.saveIngredient,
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
    saveIngredient({ workspace: selectedWorkspace, ...values });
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
          <Stack direction="row" spacing={4}>
            <InputLabel id={`base-unit`}>Unit</InputLabel>
            <Select
              labelId="base-unit"
              id="base-unit"
              // value={age}
              label="base-unit"
              // onChange={handleChange}
              {...form.register("baseUnit")}
            >
              <MenuItem value="kg">Kilogram</MenuItem>
              <MenuItem value="g">Gram</MenuItem>
              <MenuItem value="l">Liter</MenuItem>
              <MenuItem value="ml">Milliliter</MenuItem>
            </Select>
          </Stack>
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
      </Stack>
    </form>
  );
}
