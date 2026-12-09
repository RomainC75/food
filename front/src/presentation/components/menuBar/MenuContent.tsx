import { Urls } from "@/presentation/variables";
import BlenderIcon from "@mui/icons-material/Blender";
import EggIcon from "@mui/icons-material/Egg";
import HelpRoundedIcon from "@mui/icons-material/HelpRounded";
import HomeRoundedIcon from "@mui/icons-material/HomeRounded";
import InfoRoundedIcon from "@mui/icons-material/InfoRounded";
import MenuBookIcon from "@mui/icons-material/MenuBook";
import SettingsRoundedIcon from "@mui/icons-material/SettingsRounded";
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import Stack from "@mui/material/Stack";
import Link from "next/link";
import { useState } from "react";
import { JSX } from "react/jsx-runtime";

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
  const [selectedIndex, setSelectedIndex] = useState<number>(0);
  return (
    <Stack sx={{ flexGrow: 1, p: 1, justifyContent: "space-between" }}>
      <List dense>
        {mainListItems.map((item, index) => (
          <ListItem key={index} disablePadding sx={{ display: "block" }}>
            <Link href={item.url} onClick={()=>setSelectedIndex(index)}>
              <ListItemButton selected={index === selectedIndex}>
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
