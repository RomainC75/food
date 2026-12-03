import { Workspace } from "./workspace";

export type SignupUser = {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
};

export type SigninUser = {
  email: string;
  password: string;
};

export type SignedUpUser = {
  id: string;
  email: string;
};

export type ConnectedUserInfo = {
  id: string;
  email: string;
  workspaces: Workspace[];
};



export type AuthTokens = {
  accessToken: string;
  refreshToken: string;
};

export type LoginResult = {
  user: ConnectedUserInfo;
  tokens: AuthTokens;
};
