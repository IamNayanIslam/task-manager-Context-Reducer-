import FormComponent from "./Components/FormComponent";
import TaskComponent from "./Components/TaskComponent";

function App() {
  return (
    <>
      <div className="w-full min-h-screen flex flex-col items-center justify-center ">
        <FormComponent />
        <ul className="w-full md:w-2/4">
          <TaskComponent />
        </ul>
      </div>
    </>
  );
}

export default App;
