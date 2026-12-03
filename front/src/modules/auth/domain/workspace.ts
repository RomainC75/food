export const WORKSPACE_NAME_MIN: number = 8;
export const WORKSPACE_NAME_MAX: number = 30;

export class NewWorkspace {
  #name: string = "";
  constructor(name: string) {
    const trimmed = name.trim();
    if (
      trimmed.length < WORKSPACE_NAME_MIN ||
      trimmed.length > WORKSPACE_NAME_MAX
    ) {
      throw new Error(
        `Workspace name must be between ${WORKSPACE_NAME_MIN} and ${WORKSPACE_NAME_MAX} characters`,
      );
    }
    this.#name = trimmed;
  }

  get name(): string {
    return this.#name;
  }
}

export class Workspace extends NewWorkspace {
  #id: string = "";
  constructor(id: string, name: string) {
    super(name);
    this.#id = id;
  }

  get id(): string {
    return this.#id;
  }
}
