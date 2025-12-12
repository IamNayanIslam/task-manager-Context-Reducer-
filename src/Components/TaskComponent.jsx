import { useContext } from "react";
import { TasksContext } from "../Context/TasksContext";

const TaskComponent = ({ task: { task = "", isComplete, id } }) => {
  const { dispatch } = useContext(TasksContext);

  const toggleComplete = (id) => {
    dispatch({ type: "TOGGLE_COMPLETE", payload: id });
  };

  const handleTaskDelete = (id) => {
    dispatch({ type: "DELETE_TASK", payload: id });
  };

  const handleTaskUpdate = (task, id) => {
    dispatch({ type: "SET_IS_UPDATING" });
    dispatch({ type: "SET_INPUT_VALUE", payload: task });
    dispatch({ type: "SET_ITEM_TO_BE_UPDATED_ID", payload: id });
  };
  return (
    <>
      <li className="w-full flex justify-between items-center  p-5">
        <p className={` ${isComplete ? "text-green-600 line-through" : ""}`}>
          {task}
        </p>

        <div className="flex gap-2">
          <button
            className="p-2 bg-green-600 rounded-md text-white"
            onClick={() => toggleComplete(id)}
          >
            {isComplete ? "Completed" : "Complete"}
          </button>
          <button
            className="p-2 bg-blue-600 rounded-md text-white"
            onClick={() => handleTaskUpdate(task, id)}
          >
            Edit
          </button>
          <button
            className="p-2 bg-red-600 rounded-md text-white"
            onClick={() => handleTaskDelete(id)}
          >
            Delete
          </button>
        </div>
      </li>
    </>
  );
};

export default TaskComponent;
