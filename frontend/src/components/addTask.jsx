import { useState } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function AddTask() {
  let [taskData, setTaskData] = useState({ title: "", desc: "" });
  const navigate = useNavigate();

  const handleAddTask = async () => {
    if (!taskData.title || !taskData.desc) {
      return toast.error("Please fill both Title and Description");
    }

    const toastId = toast.loading("Adding task...");

    try {
      const api = "http://localhost:3001/add";
      const response = await fetch(api, {
        method: "Post",
        body: JSON.stringify(taskData),
        credentials: "include",
        headers: { "Content-Type": "Application/json" },
      });

      if (!response.ok)
        throw new Error(`HTTP error! status: ${response.status}`);

      const result = await response.json();
      if (result.success) {
        toast.success("Task added successfully!", { id: toastId });
        setTaskData({});
        navigate("/");
      }
    } catch (error) {
      console.error("Failed to add task : ", error);
      toast.error("Failed to add task", { id: toastId });
    }
  };

  return (
    <div className="flex justify-center items-start pt-10">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">
          Add New Task
        </h1>

        <div className="space-y-5">
          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="title"
            >
              Title
            </label>
            <input
              type="text"
              id="title"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition"
              placeholder="e.g., Buy Groceries"
              value={taskData.title || ""}
              onChange={(e) => {
                setTaskData({ ...taskData, title: e.target.value });
              }}
              autoFocus
            />
          </div>

          <div>
            <label
              className="block text-sm font-semibold text-gray-700 mb-2"
              htmlFor="desc"
            >
              Description
            </label>
            <textarea
              id="desc"
              rows="5"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition resize-none"
              placeholder="Enter task details..."
              onChange={(e) => {
                setTaskData({ ...taskData, desc: e.target.value });
              }}
              value={taskData.desc || ""}
            ></textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button
              className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 shadow-md"
              onClick={handleAddTask}
            >
              Save Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
