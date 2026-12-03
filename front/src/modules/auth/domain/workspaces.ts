import { NewWorkspace, Workspace } from "./workspace";

export interface Workspaces {
  create(newWorkspace: NewWorkspace): Promise<Workspace>;
}
