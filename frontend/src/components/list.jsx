import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

export default function List() {
  let navigate = useNavigate();
  const [taskData, setTaskData] = useState([]);
  const [allSelect, setAllSelect] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const response = await fetch("http://localhost:3001", {
        credentials: "include",
      });
      const result = await response.json();
      if (result.success) {
        setTaskData(result.data);
      }
    } catch (err) {
      console.error(err);
    }
  }

  async function deleteTask(id) {
    if (!window.confirm("Are you sure?")) return;

    const toastId = toast.loading("Deleting...");
    try {
      let res = await fetch(`http://localhost:3001/delete/${id}`, {
        method: "delete",
        credentials:'include'
      });
      res = await res.json();
      if (res.success) {
        toast.success("Task deleted", { id: toastId });
        fetchData();
      } else {
        toast.error("Failed to delete", { id: toastId });
      }
    } catch (e) {
      toast.error("Error deleting task", { id: toastId });
    }
  }

  function selectAll(e) {
    if (e.target.checked) {
      let allIds = taskData.map((task) => task._id);
      setAllSelect(allIds);
    } else {
      setAllSelect([]);
    }
  }

  function selectOneFunc(id) {
    if (allSelect.includes(id)) {
      setAllSelect(allSelect.filter((select) => select !== id));
    } else {
      setAllSelect([id, ...allSelect]);
    }
  }

  async function deleteSelected() {
    if (allSelect.length === 0) return toast("Select items first");
    if (!window.confirm(`Delete ${allSelect.length} items?`)) return;

    const toastId = toast.loading("Deleting selected...");
    try {
      let response = await fetch("http://localhost:3001/delete-multiple", {
        method: "delete",
        body: JSON.stringify(allSelect),
        credentials:'include',
        headers: { "Content-Type": "application/json" },
      });
      if (response.ok) {
        toast.success("Items deleted successfully", { id: toastId });
        setAllSelect([]);
        fetchData();
      }
    } catch (error) {
      console.log('error thrown')
      toast.error("Something went wrong", { id: toastId });
    } 
  }

  return (
    <div className="max-w-5xl mx-auto mt-10">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Your Tasks</h1>
        {taskData.length > 0 && (
          <div className="flex items-center gap-3 bg-white p-2 rounded-lg shadow-sm border">
            <input
              type="checkbox"
              id="select-all"
              className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              onChange={selectAll}
              checked={
                taskData.length > 0 && allSelect.length === taskData.length
              }
            />
            <label
              htmlFor="select-all"
              className="text-gray-600 font-medium cursor-pointer"
            >
              Select All
            </label>
          </div>
        )}
      </div>

      {taskData?.length > 0 ? (
        <div className="bg-white shadow-md rounded-xl overflow-hidden border border-gray-200">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                    Select
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider w-10">
                    #
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Title
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Description
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {taskData.map((task, index) => (
                  <tr
                    key={task._id}
                    className="hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 whitespace-nowrap">
                      <input
                        type="checkbox"
                        className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                        checked={allSelect.includes(task._id)}
                        onChange={() => selectOneFunc(task._id)}
                      />
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                      {index + 1}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900">
                      {task.title}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                      {task.desc}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link
                        to={"/update/" + task._id}
                        className="text-indigo-600 hover:text-indigo-900 mr-4"
                      >
                        Edit
                      </Link>
                      <button
                        onClick={() => deleteTask(task._id)}
                        className="text-red-600 hover:text-red-900"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-xl shadow-sm border border-gray-200">
          <h2 className="text-2xl font-bold text-gray-400 mb-2">
            No Tasks Found
          </h2>
          <p className="text-gray-500 mb-6">
            Start by adding a new task to your list.
          </p>
          <Link
            to="/add"
            className="bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
          >
            Create Task
          </Link>
        </div>
      )}

      {allSelect.length > 0 && (
        <div className="fixed bottom-8 right-8 animate-bounce">
          <button
            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-full shadow-lg transition transform hover:scale-105"
            onClick={deleteSelected}
          >
            Delete Selected ({allSelect.length})
          </button>
        </div>
      )}
    </div>
  );
}
