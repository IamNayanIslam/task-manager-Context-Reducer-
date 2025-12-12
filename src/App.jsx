import { useContext } from "react";
import FormComponent from "./Components/FormComponent";
import TaskComponent from "./Components/TaskComponent";
import { TasksContext } from "./Context/TasksContext";

function App() {
  const { state } = useContext(TasksContext);
  return (
    <>
      <div className="w-full min-h-screen flex flex-col items-center justify-center ">
        <FormComponent />
        <ul className="w-full md:w-2/4">
          {state.tasks.map((task) => (
            <TaskComponent key={task.id} task={task} />
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
