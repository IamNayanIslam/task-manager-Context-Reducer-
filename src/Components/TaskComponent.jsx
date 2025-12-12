import { useContext } from "react";
import { TasksContext } from "../Context/TasksContext";

const TaskComponent = ({ task }) => {
  const { state, dispatch } = useContext(TasksContext);
  return (
    <>
      <li className="w-full flex justify-between items-center  p-5">
        <p>{task.task}</p>

        <div className="flex gap-2">
          <button className="p-2 bg-green-600 rounded-md text-white">
            Complete
          </button>
          <button className="p-2 bg-blue-600 rounded-md text-white">
            Edit
          </button>
          <button className="p-2 bg-red-600 rounded-md text-white">
            Delete
          </button>
        </div>
      </li>
    </>
  );
};

export default TaskComponent;
