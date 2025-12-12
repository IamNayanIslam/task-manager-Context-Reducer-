import React from "react";

const FormComponent = () => {
  return (
    <div className="w-full md:w-2/4">
      <form action="" className="flex gap-4 w-full p-5">
        <input
          type="text"
          placeholder="Describe your next task here..."
          className="border border-gray-400 flex-1 p-2 rounded-md focus:outline-none focus:ring focus:ring-violet-300 "
        />
        <button
          type="submit"
          className="px-4 py-2 bg-violet-600 text-white rounded-md"
        >
          Add Task
        </button>
      </form>
    </div>
  );
};

export default FormComponent;
