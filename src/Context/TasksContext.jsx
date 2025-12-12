import { createContext, useEffect, useReducer } from "react";
import { TasksReducer } from "../Reducer/TasksReducer";

export const TasksContext = createContext({
  state: {},
  dispatch: () => {},
});

const INITIAL_TASKS = {
  tasks: [],
  inputValue: "",
  itemToBeUpdatedId: 0,
  isUpdating: false,
};

export const TasksContextProvider = ({ children }) => {
  const [state, dispatch] = useReducer(
    TasksReducer,
    JSON.parse(localStorage.getItem("state")) || INITIAL_TASKS
  );

  useEffect(() => {
    localStorage.setItem("state", JSON.stringify(state));
  });

  const values = { state, dispatch };

  return (
    <TasksContext.Provider value={values}>{children}</TasksContext.Provider>
  );
};
