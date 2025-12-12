import { useContext, useEffect } from "react";
import { TasksContext } from "../Context/TasksContext";

const FormComponent = () => {
  const { state, dispatch } = useContext(TasksContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    const task = { task: state.inputValue, id: Date.now(), isComplete: false };
    if (task.task.trim().length === 0) {
      alert("Please inter a valid task description!!!");
      dispatch({ type: "SET_INPUT_VALUE", payload: "" });
      return;
    }
    dispatch({ type: "SET_TASKS", payload: task });
    dispatch({ type: "SET_INPUT_VALUE", payload: "" });
  };

  const handelUpdate = (e) => {
    e.preventDefault();
    dispatch({ type: "UPDATE_TASK" });
    dispatch({ type: "SET_INPUT_VALUE", payload: "" });
    dispatch({ type: "SET_ITEM_TO_BE_UPDATED_ID", payload: 0 });
    dispatch({ type: "SET_IS_UPDATING" });
  };

  const handleChange = (e) => {
    dispatch({ type: "SET_INPUT_VALUE", payload: e.target.value });
  };

  useEffect(() => {
    console.log(state.inputValue);
  }, [state]);
  return (
    <div className="w-full md:w-2/4">
      <form
        onSubmit={state.isUpdating ? handelUpdate : handleSubmit}
        className="flex gap-4 w-full p-5"
      >
        <input
          type="text"
          placeholder="Describe your next task here..."
          className="border border-gray-400 flex-1 p-2 rounded-md focus:outline-none focus:ring focus:ring-violet-300"
          value={state.inputValue}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="px-4 py-2 bg-violet-600 text-white rounded-md"
        >
          {state.isUpdating ? "Update Task" : "Add Task"}
        </button>
      </form>
    </div>
  );
};

export default FormComponent;
