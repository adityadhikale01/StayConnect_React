import { useContext } from "react";
import { AuthContext } from "./authContextDef.js";

export function useAuth() {
  return useContext(AuthContext);
}
