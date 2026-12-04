import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import EggIcon from "@mui/icons-material/Egg";
import BlenderIcon from "@mui/icons-material/Blender";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import HelpRoundedIcon from "@mui/icons-material/HelpRounded";
import { JSX } from "react/jsx-runtime";
import { Urls } from "@/presentation/variables";
import Link from "next/link";

type MenuEntry = {
  text: string;
  icon: JSX.Element;
  url: string;
};

const mainListItems: MenuEntry[] = [
  { text: "Home", icon: <HomeRoundedIcon />, url: Urls.home },
  { text: "Ingredients", icon: <EggIcon />, url: Urls.ingredients },
  { text: "Recipe", icon: <BlenderIcon />, url: Urls.recipes },
  { text: "Menu", icon: <MenuBookIcon />, url: Urls.menus },
];

const secondaryListItems: MenuEntry[] = [
  { text: "Settings", icon: <SettingsRoundedIcon />, url: Urls.settings },
  { text: "About", icon: <InfoRoundedIcon />, url: Urls.about },
  { text: "Feedback", icon: <HelpRoundedIcon />, url: Urls.feedback },
];

export default function MenuContent() {
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <Link href={item.url}>
              <ListItemButton selected={index === 0}>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
      <List dense>
        {secondaryListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <Link href={item.url}>
              <ListItemButton>
                <ListItemIcon>{item.icon}</ListItemIcon>
                <ListItemText primary={item.text} />
              </ListItemButton>
            </Link>
          </ListItem>
        ))}
      </List>
    </Stack>
  );
}
