import { AxiosInstance } from "axios";
import { Workspaces } from "../domain/workspaces";
import { WorkspaceResDto } from "@/modules/dtos/res/auth-res";
import { httpErrorMessage } from "./http-client";
import { NewWorkspace, Workspace } from "../domain/workspace";

const WORKSPACE_URL = "/auth/workspace";

export class HttpWorkspaces implements Workspaces {
  constructor(private http: AxiosInstance) {}

  async create(newWorkspace: NewWorkspace): Promise<Workspace> {
    try {
      const { data } = await this.http.post<WorkspaceResDto>(WORKSPACE_URL, { name: newWorkspace.name });
      return new Workspace(data.id, data.name);
    } catch (error) {
      throw new Error(httpErrorMessage(error, "Could not create the workspace"));
    }
  }
}
