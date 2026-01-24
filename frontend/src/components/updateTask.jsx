import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

export default function UpdateTask() {
  const { id } = useParams();
  let [taskData, setTaskData] = useState({ title: "", desc: "" });
  const navigate = useNavigate();

  async function fetchData() {
    try {
      const response = await fetch("http://localhost:3001/task/" + id, {
        credentials:'include'
      });
      const data = await response.json();
      if (data && typeof data === "object" && "title" in data) {
        setTaskData(data);
      }
    } catch (error) {
      toast.error("Could not load task data");
    }
  }

  useEffect(() => {
    fetchData();
  }, []);
  async function handleUpdate() {
    const toastId = toast.loading("Updating...");
    try {
      let api = "http://localhost:3001/update/" + id;
      await fetch(api, {
        method: "put",
        body: JSON.stringify(taskData),
        credentials:'include',
        headers: { "Content-Type": "application/json" },
      });
      setTaskData({});
      toast.success("Task updated!", { id: toastId });
      navigate("/");
    } catch (error) {
      toast.error("Update failed", { id: toastId });
    }
  }

  return (
    <div className="flex justify-center items-start pt-10">
      <div className="w-full max-w-2xl bg-white p-8 rounded-xl shadow-lg border border-gray-100">
        <h1 className="text-2xl font-bold text-gray-800 mb-6 border-b pb-2">
          Update Task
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
              placeholder="Enter Task Title..."
              autoFocus
              value={taskData.title || ""}
              onChange={(e) => {
                setTaskData({ ...taskData, title: e.target.value });
              }}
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
              placeholder="Enter Task Description..."
              value={taskData.desc || ""}
              onChange={(e) => {
                setTaskData({ ...taskData, desc: e.target.value });
              }}
            >{taskData.desc}</textarea>
          </div>

          <div className="flex justify-end gap-3 pt-4">
            <button
              className="px-6 py-2 rounded-lg text-gray-600 hover:bg-gray-100 transition"
              onClick={() => navigate("/")}
            >
              Cancel
            </button>
            <button
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2 px-6 rounded-lg transition duration-300 shadow-md"
              onClick={handleUpdate}
            >
              Update Task
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
