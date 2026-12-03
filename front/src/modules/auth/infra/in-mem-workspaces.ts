import { Uuids } from "@/modules/shared/domain/uuid";
import { Workspaces } from "../domain/workspaces";
import { NewWorkspace, Workspace } from "../domain/workspace";

export class InMemWorkspaces implements Workspaces {
  created: Workspace[] = [];
  isResponseError = false;

  constructor(private uuidGen: Uuids) {}

  async create(newWorkspace: NewWorkspace): Promise<Workspace> {
    if (this.isResponseError) throw new Error("Could not create the workspace");
    const workspace = new Workspace(this.uuidGen.now(), newWorkspace.name);
    this.created.push(workspace);
    return workspace;
  }

  setIsResponseError(isResponseError: boolean): InMemWorkspaces {
    this.isResponseError = isResponseError;
    return this;
  }
}
