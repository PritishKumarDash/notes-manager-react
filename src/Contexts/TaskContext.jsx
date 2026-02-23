import { createContext, useContext, useEffect, useState } from "react";
import { useTrash } from "./TrashContext";

export const TaskContext = createContext();

export const useTask = () => useContext(TaskContext);

export const TaskProvider = ({ children }) => {
  const [tasks, setTasks] = useState([]);
  const { addTrash } = useTrash();

  const addTask = (task) => {
    setTasks((prev) => [{ id: Date.now(), ...task }, ...prev]);
  };
 
  const updateTask = (id, updatedTask) => {
    setTasks(prev =>
      prev.map(t =>
        t.id === id ? { ...t, ...updatedTask } : t
      )
    );
  };

 
  const deleteTask = (id) => {
    const task = tasks.find(t => t.id === id);
    if(!task) return;
    addTrash(task, "task");
    setTasks(prev => prev.filter(t => t.id !== id));

  };

  
  const toggleComplete = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task.id === id
          ? { ...task, completed: !task.completed }
          : task
      )
    );
  };

  const clearCompleted = () => {
    setTasks((prev) => prev.filter(tasks => !tasks.completed));
  }

  useEffect(() => {
    const stored = JSON.parse(localStorage.getItem("tasks"));
    if (stored) setTasks(stored);
  }, []);

  
  useEffect(() => {
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks]);

  return (
    <TaskContext.Provider
      value={{ tasks, addTask, updateTask, deleteTask, toggleComplete, clearCompleted }}
    >
      {children}
    </TaskContext.Provider>
  );
};
