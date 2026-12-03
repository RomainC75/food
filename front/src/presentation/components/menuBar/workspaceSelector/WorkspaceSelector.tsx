import { Workspace } from "@/modules/auth/domain/user";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import {
  FormControl,
  FormHelperText,
  Input,
  InputLabel,
  MenuItem,
  Select,
  SelectChangeEvent,
} from "@mui/material";
import { useEffect } from "react";
import { useShallow } from "zustand/shallow";

const WorkspaceSelector = () => {
  const { workspaces, selectWorkspace, selectedWorkspace } = useAuthStore(
    useShallow((state) => ({
      workspaces: state.connectedUser?.workspaces,
      selectWorkspace: state.selectWorkspace,
      selectedWorkspace: state.selectedWorkspace,
    })),
  );

  const handleChange = (event: SelectChangeEvent<string>) => {
    console.log("-> event : ", event.target);
    selectWorkspace(event.target.value)
    // selectWorkspace(workspace);
  };

  useEffect(()=>{
    console.log("-> UE", workspaces, selectedWorkspace)
  }, [selectedWorkspace, workspaces])

  if (!workspaces || workspaces?.length === 0) {
    return (
      <div>
        create you first workspace
        <Input />
      </div>
    );
  }

  return (
    <FormControl fullWidth>
      <InputLabel id="demo-simple-select-label">Age</InputLabel>
      <Select
        labelId="workspace-select-label"
        label="Workspace"
        value={selectedWorkspace?.name ?? ""}
        onChange={handleChange}
      >
        {workspaces.map((w, i) => (
          // <div key={i} onClick={onSelectWorkspace(w)}>{w.name}</div>
          <MenuItem value={w.id} key={i}>
            {w.name}
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );
};

export default WorkspaceSelector;
