import { Overview, Overviews } from "../domain/overviews";
import { Workspace } from "../domain/workspace";

export class OverviewSrv {
  constructor(private overviews: Overviews) {}

  get(workspace: Workspace): Promise<Overview> {
    return this.overviews.get(workspace);
  }
}
