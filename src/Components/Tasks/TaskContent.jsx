import React, { useMemo, useState } from "react";
import { useTheme } from "../../Contexts/ThemeContext";
import { useTask } from "../../Contexts/TaskContext";

function TaskContent() {
  const { theme } = useTheme();
  const { tasks, addTask, deleteTask, updateTask, toggleComplete, clearCompleted } = useTask();

  const [taskText, setTaskText] = useState("");
  const [isTaskEditable, setIsTaskEditable] = useState(null);
  const [dueDate, setDueDate] = useState("");
  const [priority, setPriority] = useState("medium");
  const [sortType, setSortType] = useState("newest");
  const [filter, setFilter] = useState("all");

  const activeCount = tasks.filter(t => !t.completed).length;
  const completedCount = tasks.filter(t => t.completed).length;

  const filteredTasks = useMemo(() => {
    let result = [...tasks];

    // FILTER
    if (filter === "active")
      result = result.filter(t => !t.completed);

    if (filter === "completed")
      result = result.filter(t => t.completed);

    // SORT
    switch (sortType) {
      case "newest":
        result.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
        break;

      case "oldest":
        result.sort((a, b) => new Date(a.createdAt) - new Date(b.createdAt));
        break;

      case "priority":
        const order = { high: 1, medium: 2, low: 3 };
        result.sort((a, b) => order[a.priority] - order[b.priority]);
        break;

      case "due":
        result.sort(
          (a, b) =>
            new Date(a.dueDate || "9999-12-31") -
            new Date(b.dueDate || "9999-12-31")
        );
        break;

      default:
        break;
    }

    return result;
  }, [tasks, filter, sortType]);

  const editTask = (id) => {
   updateTask(id, { text: taskText });
    setIsTaskEditable(null);
    setTaskText("");
  };

  const add = (e) => {
    e.preventDefault();
    if (!taskText.trim()) return;

    addTask({
      text: taskText,
      completed: false,
      createdAt: new Date().toISOString(),
      dueDate,
      priority
    });

    setTaskText("");
    setDueDate("");
    setPriority("medium");
  };


  const getDueColor = (date) => {
    const today = new Date().toISOString().split("T")[0];
    if (date < today) return "text-red-500";
    if (date === today) return "text-yellow-500";
    return "text-green-500";
  };

  const getPriorityColor = (p) => {
    if (p === "high") return "bg-red-500";
    if (p === "medium") return "bg-yellow-500";
    return "bg-green-500";
  };

  const containerTheme =
    theme === "light"
      ? "bg-gradient-to-br from-indigo-100 via-white to-purple-100 text-black"
      : "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white";

  const cardTheme =
    theme === "light"
      ? "bg-white/70 border-gray-200"
      : "bg-white/5 border-white/10";

  const panelTheme =
    theme === "light"
      ? "bg-white/60 border-gray-200"
      : "bg-white/5 border-white/10";

  return (
    <div className={`min-h-screen flex flex-col items-center p-10 transition-all duration-500 ${containerTheme}`}>

      <h1 className="text-4xl font-extrabold mb-10 text-center">
        ✨ Smart Task Board
      </h1>

      <div className="mb-6 text-lg font-medium">
        Total: {tasks.length} | Active: {activeCount} | Completed: {completedCount}
      </div>

      {/* ADD PANEL */}
      <div className={`w-full max-w-3xl backdrop-blur-xl border rounded-2xl p-6 shadow-2xl ${panelTheme}`}>
        <form onSubmit={add} className="flex gap-4">
          <input
            type="text"
            placeholder="Enter your task..."
            value={taskText}
            onChange={(e) => setTaskText(e.target.value)}
            className="flex-1 px-5 py-3 rounded-xl border outline-none focus:ring-2 focus:ring-indigo-500 text-black"
          />

          <input
            type="date"
            value={dueDate}
            onChange={(e) => setDueDate(e.target.value)}
            className="px-4 py-3 rounded-xl border text-black"
          />

          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="px-4 py-3 rounded-xl border text-black"
          >
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          <button className="px-6 py-3 rounded-xl bg-indigo-600 text-white hover:scale-105 transition">
            ➕ Add
          </button>
        </form>
      </div>

      {/* FILTER BUTTONS */}
      <div className="flex gap-4 mt-6">
        {["all", "active", "completed"].map(type => (
          <button
            key={type}
            onClick={() => setFilter(type)}
            className={`px-4 py-2 rounded-lg border transition
              ${filter === type
                ? "bg-indigo-600 text-white"
                : theme === "light"
                  ? "bg-white"
                  : "bg-slate-700 text-white"
              }`}
          >
            {type.toUpperCase()}
          </button>
        ))}
      </div>

      {/* SORT */}
      <p className="mt-4 text-sm opacity-60">Sort By</p>

      <select
        value={sortType}
        onChange={(e) => setSortType(e.target.value)}
        className="mt-2 px-4 py-2 rounded-lg border text-black"
      >
        <option value="newest">Newest</option>
        <option value="oldest">Oldest</option>
        <option value="priority">Priority</option>
        <option value="due">Due Date</option>
      </select>

      {/* CLEAR COMPLETED */}
      {completedCount > 0 && (
        <button
          onClick={clearCompleted}
          className="mt-5 px-6 py-2 rounded-xl bg-red-500 text-white hover:bg-red-800 transition shadow-md"
        >
          Clear Completed ({completedCount})
        </button>
      )}

      {/* TASK LIST */}
      <div className="w-full max-w-3xl mt-10 space-y-4">

        {filteredTasks.length === 0 && (
          <p className="text-center opacity-60">No tasks yet 🚀</p>
        )}

        {filteredTasks.map(task => (
          <div
            key={task.id}
            className={`flex justify-between items-center p-5 rounded-xl shadow-lg border backdrop-blur-lg ${cardTheme}`}
          >

            {/* LEFT */}
            <div className="flex items-center gap-4 flex-1">
              <input
                type="checkbox"
                checked={task.completed}
                onChange={() => toggleComplete(task.id)}
              />

              {isTaskEditable === task.id ? (
                <input
                  value={taskText}
                  onChange={(e) => setTaskText(e.target.value)}
                  className="px-3 py-1 rounded text-black"
                />
              ) : (
                <span className={`text-lg ${task.completed ? "line-through opacity-50" : "font-medium"}`}>
                  {task.text}

                  {task.dueDate && (
                    <div className={`text-xs mt-1 ${getDueColor(task.dueDate)}`}>
                      Due: {task.dueDate}
                    </div>
                  )}
                </span>
              )}
            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              <span className={`px-3 py-1 text-xs text-white rounded-full ${getPriorityColor(task.priority)}`}>
                {task.priority}
              </span>

              <button
                onClick={() =>
                  isTaskEditable === task.id
                    ? editTask(task.id)
                    : (setIsTaskEditable(task.id), setTaskText(task.text))
                }
                className="px-3 py-2 rounded-lg bg-yellow-500 text-white"
              >
                {isTaskEditable === task.id ? "💾" : "✏️"}
              </button>

              <button
                onClick={() => deleteTask(task.id)}
                className="px-3 py-2 rounded-lg bg-red-500 text-white"
              >
                🗑
              </button>

            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default TaskContent;
