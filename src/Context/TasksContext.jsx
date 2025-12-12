import { createContext } from "react";

export const TasksContext = createContext({
  state: {},
  dispatch: () => {},
});
