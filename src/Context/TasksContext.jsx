import { createContext, useReducer } from "react";
import { TasksReducer } from "../Reducer/TasksReducer";

export const TasksContext = createContext({
  state: {},
  dispatch: () => {},
});

const INITIAL_TASKS = {
  tasks: [],
  inputValue: "",
  itemToBeUpdatedID: 0,
  isUpdating: false,
};

export const TasksContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(TasksReducer, INITIAL_TASKS);

  const values = { state, dispatch };

  return (
    <TasksContext.Provider value={values}>{children}</TasksContext.Provider>
  );
};
