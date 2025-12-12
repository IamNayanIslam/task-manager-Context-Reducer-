export const TasksReducer = (
  state,
  { type, payload } = {
    type: "",
    payload: () => {},
  }
) => {
  switch (type) {
    case "SET_TASKS":
      return { ...state, tasks: [...state.tasks, payload] };
    case "SET_INPUT_VALUE":
      return { ...state, inputValue: payload };
  }
};
