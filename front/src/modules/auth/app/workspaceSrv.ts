import { NewWorkspace, Workspace } from "../domain/workspace";
import { Workspaces } from "../domain/workspaces";

export class WorkspaceSrv {
  constructor(private workspaces: Workspaces) {}

  create(name: string): Promise<Workspace> {
    const newWorkspace = new NewWorkspace(name);
    return this.workspaces.create(newWorkspace);
  }
}
