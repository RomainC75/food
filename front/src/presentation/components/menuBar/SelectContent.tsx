import * as React from "react";
import MuiAvatar from "@mui/material/Avatar";
import MuiListItemAvatar from "@mui/material/ListItemAvatar";
import MenuItem from "@mui/material/MenuItem";
import ListItemText from "@mui/material/ListItemText";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListSubheader from "@mui/material/ListSubheader";
import type { SelectChangeEvent } from "@mui/material/Select";
import Select, { selectClasses } from "@mui/material/Select";
import Divider from "@mui/material/Divider";
import { styled } from "@mui/material/styles";
import AddRoundedIcon from "@mui/icons-material/AddRounded";
import DevicesRoundedIcon from "@mui/icons-material/DevicesRounded";
import { useAuthStore } from "@/presentation/state-manager/providers/authProvider";
import { useShallow } from "zustand/shallow";
import { useRouter } from "next/navigation";
import { Urls } from "@/presentation/variables";

const CREATE_WORKSPACE = "create-workspace";

const Avatar = styled(MuiAvatar)(({ theme }) => ({
  width: 28,
  height: 28,
  backgroundColor: (theme.vars || theme).palette.background.paper,
  color: (theme.vars || theme).palette.text.secondary,
  border: `1px solid ${(theme.vars || theme).palette.divider}`,
}));

const ListItemAvatar = styled(MuiListItemAvatar)({
  minWidth: 0,
  marginRight: 12,
});

export default function SelectContent() {
  const router = useRouter();
  const { selectedWorkspace, workspaces, selectWorkspace } = useAuthStore(
    useShallow((state) => ({
      selectedWorkspace: state.selectedWorkspace,
      workspaces: state.connectedUser?.workspaces,
      selectWorkspace: state.selectWorkspace,
    })),
  );

  const handleChange = (event: SelectChangeEvent) => {
    if (event.target.value === CREATE_WORKSPACE) {
      router.push(Urls.newWorkspace);
      return;
    }
    selectWorkspace(event.target.value as string);
  };

  React.useEffect(() => {
    console.log("-selected workspace", selectedWorkspace);
  }, [selectedWorkspace]);

  return (
    <Select
      labelId="company-select"
      id="company-simple-select"
      value={selectedWorkspace?.id}
      onChange={handleChange}
      displayEmpty
      inputProps={{ "aria-label": "Select company" }}
      fullWidth
      sx={{
        maxHeight: 56,
        width: 215,
        "&.MuiList-root": {
          p: "8px",
        },
        [`& .${selectClasses.select}`]: {
          display: "flex",
          alignItems: "center",
          gap: "2px",
          pl: 1,
        },
      }}
    >
      <ListSubheader sx={{ pt: 0 }}>Available workspaces</ListSubheader>
      {workspaces &&
        workspaces.map((w) => (
          <MenuItem value={w.id} key={w.id}>
            <ListItemAvatar>
              <Avatar alt="Sitemark web">
                <DevicesRoundedIcon sx={{ fontSize: "1rem" }} />
              </Avatar>
            </ListItemAvatar>
            <ListItemText
              primary={w.name}
              // secondary="Web app"
            />
          </MenuItem>
        ))}

      <Divider sx={{ mx: -1 }} />
      <MenuItem value={CREATE_WORKSPACE}>
        <ListItemIcon>
          <AddRoundedIcon />
        </ListItemIcon>
        <ListItemText primary="Add workspace" />
      </MenuItem>
    </Select>
  );
}
