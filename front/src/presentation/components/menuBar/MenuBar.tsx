import { useState } from "react";
import DinnerDiningIcon from "@mui/icons-material/DinnerDining";
import HomeIcon from "@mui/icons-material/Home";
import EggIcon from "@mui/icons-material/Egg";
import DoubleArrowIcon from "@mui/icons-material/DoubleArrow";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";

import "./MenuBar.module.scss";
import WorkspaceSelector from "./workspaceSelector/WorkspaceSelector";
import Link from "next/link";

const MenuBar = () => {
  const [isVisible, setIsVisible] = useState<boolean>(true);

  return (
    <div
      className={`MenuBar menu_bar dark--background ${!isVisible ? "closed" : ""}`}
    >
      <div className="flex flex-row-reverse">
        <DoubleArrowIcon
          className="arrow"
          onClick={() => setIsVisible((state) => !state)}
        />
      </div>
      <div className="flex justify-between pr-6">
        <Link className="simple-link" href={"/"}>
          <DinnerDiningIcon />
          <h1>Food Center</h1>
        </Link>
      </div>
      <div className="flex justify-center gap-5">
        <div>
          <HomeIcon />
        </div>
        <div>Workspace</div>
        <WorkspaceSelector />
      </div>
      <div className="flex justify-center gap-5">
        <Link className="simple-link" href={"/ingredients"}>
          <div>
            <EggIcon />
          </div>
          <div>Ingredients</div>
        </Link>
      </div>
      <div className="flex justify-center gap-5">
        <div>
          <LibraryBooksIcon />
        </div>
        <div>Recipes</div>
      </div>
    </div>
  );
};

export default MenuBar;
