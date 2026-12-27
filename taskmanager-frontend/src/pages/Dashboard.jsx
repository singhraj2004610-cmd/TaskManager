import { useEffect, useState } from "react";

import { getTasks, createTask, updateTask, deleteTask } from "../services/api";

function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [taskFilter, setTaskFilter] = useState("all");

  const [searchTerm, setSearchTerm] = useState("");

  const [showAddForm, setShowAddForm] = useState(false);

  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskPriority, setTaskPriority] = useState(2);
  const [creating, setCreating] = useState(false);
  const [createError, setCreateError] = useState("");

  const [editingTaskId, setEditingTaskId] = useState(null);
  const [editTitle, setEditTitle] = useState("");
  const [editDescription, setEditDescription] = useState("");
  const [editPriority, setEditPriority] = useState(2);
  const [editError, setEditError] = useState("");
  const [updating, setUpdating] = useState(false);

  const [pageNumber, setPageNumber] = useState(1);
  const [pageSize] = useState(10);
  const [totalPages, setTotalPages] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const [overallTotalCount, setOverallTotalCount] = useState(0);
  const [completedCount, setCompletedCount] = useState(0);
  const [pendingCount, setPendingCount] = useState(0);

  // Effect 1: Reset pagination when search or filter changes
  useEffect(() => {
    setPageNumber(1);
  }, [taskFilter, searchTerm]);

  // Effect 2: Fetch tasks from the backend
  useEffect(() => {
    async function fetchTasks() {
      setLoading(true);
      try {
        const token = localStorage.getItem("token");

        const result = await getTasks(
          token,
          pageNumber,
          pageSize,
          taskFilter === "all" ? null : taskFilter === "completed",
          searchTerm,
        );

        setTasks(result.tasks);
        setTotalPages(result.totalPages);
        setTotalCount(result.totalCount);
        setOverallTotalCount(result.overallTotalCount);
        setCompletedCount(result.completedCount);
        setPendingCount(result.pendingCount);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchTasks();
  }, [pageNumber, pageSize, taskFilter, searchTerm]);

  async function handleCreateTask(event) {
    event.preventDefault();

    setCreating(true);
    setShowAddForm(false);
    setCreateError("");

    try {
      const token = localStorage.getItem("token");

      await createTask(token, {
        title: taskTitle,
        description: taskDescription,
        priority: taskPriority,
      });

      const result = await getTasks(token, pageNumber, pageSize);

      setTasks(result.tasks);
      setTotalPages(result.totalPages);
      setTotalCount(result.totalCount);

      setTaskTitle("");
      setTaskDescription("");
      setTaskPriority(2);
    } catch (error) {
      setCreateError(error.message);
    } finally {
      setCreating(false);
    }
  }

  async function handleToggleTask(task) {
    try {
      const token = localStorage.getItem("token");

      await updateTask(token, task.id, {
        title: task.title,
        description: task.description,
        isCompleted: !task.isCompleted,
        priority: task.priority,
      });

      const result = await getTasks(token);
      setTasks(result.tasks);
    } catch (error) {
      setError(error.message);
    }
  }

  function handleEditClick(task) {
    setEditingTaskId(task.id);
    setEditTitle(task.title);
    setEditDescription(task.description || "");
    setEditPriority(task.priority);
    setEditError("");
  }

  async function handleUpdateTask(event) {
    event.preventDefault();

    setUpdating(true);
    setEditError("");

    try {
      const token = localStorage.getItem("token");

      await updateTask(token, editingTaskId, {
        title: editTitle,
        description: editDescription,
        isCompleted: tasks.find((task) => task.id === editingTaskId)
          .isCompleted,
        priority: Number(editPriority),
      });

      const result = await getTasks(token);
      setTasks(result.tasks);

      setEditingTaskId(null);
    } catch (error) {
      setEditError(error.message);
    } finally {
      setUpdating(false);
    }
  }

  async function handleDeleteTask(taskId) {
    const confirmed = window.confirm(
      "Are you sure you want to delete this task?",
    );

    if (!confirmed) {
      return;
    }

    try {
      const token = localStorage.getItem("token");

      await deleteTask(token, taskId);

      const result = await getTasks(token);
      setTasks(result.tasks);
    } catch (error) {
      setError(error.message);
    }
  }

  const filteredTasks = tasks;
  return (
    <div className="space-y-8">
      {/* Dashboard heading */}
      <div>
        <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>

        <p className="mt-2 text-gray-600">
          Welcome back! Here's an overview of your tasks.
        </p>
      </div>

      {loading && <p className="text-gray-600">Loading tasks...</p>}

      {error && <p className="text-red-600">{error}</p>}

      {/* Statistics cards */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
        {/* Total Tasks */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm font-medium text-gray-500">Total Tasks</p>
            <button
              onClick={() => setTaskFilter("all")}
              className={`size-6 rounded-full ${
                taskFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 text-gray-700 hover:bg-gray-200"
              }`}
            ></button>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-blue-600">
            {overallTotalCount}
          </h2>
        </div>

        {/* Completed Tasks */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm font-medium text-gray-500">Completed</p>
            <button
              onClick={() => setTaskFilter("completed")}
              className={`size-6 rounded-full ${
                taskFilter === "completed"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            ></button>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-green-600">
            {completedCount}
          </h2>
        </div>

        {/* Pending Tasks */}
        <div className="rounded-xl bg-white p-6 shadow-sm">
          <div className="flex justify-between">
            <p className="text-sm font-medium text-gray-500">Pending</p>
            <button
              onClick={() => setTaskFilter("pending")}
              className={`size-6 rounded-full ${
                taskFilter === "pending"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            ></button>
          </div>

          <h2 className="mt-3 text-3xl font-bold text-orange-500">
            {pendingCount}
          </h2>
        </div>
      </div>
      {/* Task List */}
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <div className="flex justify-between">
          <h2 className="mb-5 text-xl font-bold text-gray-800">My Tasks</h2>

          <div className="mb-5 flex flex-wrap gap-3">
            {/* <button
              onClick={() => setTaskFilter("all")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                taskFilter === "all"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              All
            </button> */}

            {/* <button
              onClick={() => setTaskFilter("pending")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                taskFilter === "pending"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Pending
            </button> */}

            {/* <button
              onClick={() => setTaskFilter("completed")}
              className={`rounded-lg px-4 py-2 text-sm font-medium ${
                taskFilter === "completed"
                  ? "bg-blue-600 text-white"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              Completed
            </button> */}
            <div className="mb-5">
              <input
                type="text"
                value={searchTerm}
                onChange={(event) => setSearchTerm(event.target.value)}
                placeholder="Search tasks by title..."
                className="rounded-lg border border-gray-300 px-3 focus:border-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => setShowAddForm(!showAddForm)}
            className="mb-4 rounded-lg bg-blue-600 px-4 font-medium text-white hover:bg-blue-700"
          >
            {showAddForm ? "Cancel" : "+ Add Task"}
          </button>
        </div>

        {editingTaskId !== null && (
          <form
            onSubmit={handleUpdateTask}
            className="mb-6 space-y-4 rounded-lg border border-blue-200 bg-blue-50 p-5"
          >
            <h3 className="text-lg font-semibold text-gray-800">Edit Task</h3>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Task Title
              </label>

              <input
                type="text"
                value={editTitle}
                onChange={(event) => setEditTitle(event.target.value)}
                maxLength={100}
                required
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Description
              </label>

              <textarea
                value={editDescription}
                onChange={(event) => setEditDescription(event.target.value)}
                maxLength={500}
                rows={3}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2"
              />
            </div>

            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Priority
              </label>

              <select
                value={editPriority}
                onChange={(event) => setEditPriority(event.target.value)}
                className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2"
              >
                <option value={1}>Low</option>
                <option value={2}>Medium</option>
                <option value={3}>High</option>
              </select>
            </div>

            {editError && <p className="text-sm text-red-600">{editError}</p>}

            <div className="flex gap-3">
              <button
                type="submit"
                disabled={updating}
                className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {updating ? "Saving..." : "Save Changes"}
              </button>

              <button
                type="button"
                onClick={() => setEditingTaskId(null)}
                className="rounded-lg bg-gray-200 px-5 py-2 font-medium text-gray-700 hover:bg-gray-300"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {showAddForm && (
          <div className="mb-8 rounded-xl bg-white p-6 shadow-sm">
            <h2 className="mb-4 text-xl font-bold text-gray-800">
              Add New Task
            </h2>

            <form onSubmit={handleCreateTask} className="space-y-4">
              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Task Title
                </label>

                <input
                  type="text"
                  value={taskTitle}
                  onChange={(event) => setTaskTitle(event.target.value)}
                  placeholder="Enter task title"
                  maxLength={100}
                  required
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Description
                </label>

                <textarea
                  value={taskDescription}
                  onChange={(event) => setTaskDescription(event.target.value)}
                  placeholder="Enter task description"
                  maxLength={500}
                  rows={3}
                  className="w-full rounded-lg border border-gray-300 px-4 py-2 focus:border-blue-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="mb-1 block text-sm font-medium text-gray-700">
                  Priority
                </label>

                <select
                  value={taskPriority}
                  onChange={(event) =>
                    setTaskPriority(Number(event.target.value))
                  }
                  className="w-full rounded-lg border border-gray-300 px-4 py-2"
                >
                  <option value={1}>Low</option>
                  <option value={2}>Medium</option>
                  <option value={3}>High</option>
                </select>
              </div>

              {createError && (
                <p className="text-sm text-red-600">{createError}</p>
              )}

              <button
                type="submit"
                disabled={creating}
                className="rounded-lg bg-blue-600 px-5 py-2 font-medium text-white hover:bg-blue-700 disabled:opacity-50"
              >
                {creating ? "Creating..." : "Save"}
              </button>
            </form>
          </div>
        )}

        {filteredTasks.length === 0 ? (
          <p className="text-gray-500">
            {tasks.length === 0
              ? "You haven't created any tasks yet."
              : "No tasks found in this filter."}
          </p>
        ) : (
          <div className="space-y-4">
            {filteredTasks.map((task) => (
              <div
                key={task.id}
                className="flex items-center justify-between rounded-lg border border-gray-200 p-4"
              >
                <div>
                  <h3 className="font-semibold text-gray-800">{task.title}</h3>

                  <p className="mt-1 text-sm text-gray-500">
                    {task.description || "No description"}
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium ${
                      task.priority === 1
                        ? "bg-green-100 text-green-700"
                        : task.priority === 2
                          ? "bg-yellow-100 text-yellow-700"
                          : "bg-red-100 text-red-700"
                    }`}
                  >
                    {task.priority === 1
                      ? "Low Priority"
                      : task.priority === 2
                        ? "Medium Priority"
                        : "High Priority"}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleEditClick(task)}
                    className="rounded-lg bg-blue-100 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-200"
                  >
                    Edit
                  </button>

                  <button
                    type="button"
                    onClick={() => handleToggleTask(task)}
                    className={`rounded-full px-3 py-2 text-sm font-medium ${
                      task.isCompleted
                        ? "bg-green-100 text-green-700 hover:bg-green-200"
                        : "bg-orange-100 text-orange-700 hover:bg-orange-200"
                    }`}
                  >
                    {task.isCompleted ? "Pending" : "Complete"}
                  </button>

                  <button
                    type="button"
                    onClick={() => handleDeleteTask(task.id)}
                    className="rounded-lg bg-red-100 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-200"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {totalPages > 1 && (
          <div className="mt-6 flex items-center justify-between border-t border-gray-200 pt-4">
            <button
              onClick={() => setPageNumber(pageNumber - 1)}
              disabled={pageNumber === 1}
              className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Previous
            </button>

            <span className="text-sm text-gray-600">
              Page {pageNumber} of {totalPages}
            </span>

            <button
              onClick={() => setPageNumber(pageNumber + 1)}
              disabled={pageNumber === totalPages}
              className="rounded-lg bg-gray-100 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-200 disabled:cursor-not-allowed disabled:opacity-50"
            >
              Next
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default Dashboard;
