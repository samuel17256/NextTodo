"use client";

import { useState } from "react";

interface Task {
  text: string;
  done: boolean;
}

export default function Home() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [newTasks, setNewTasks] = useState("");

  const addTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTasks.trim()) return;
    setTasks([...tasks, { text: newTasks.trim(), done: false }]);
    setNewTasks("");
  };
  const toggleDone = (index: number) => {
    setTasks((prevTask) =>
      prevTask.map((task, i) =>
        i === index ? { ...task, done: !task.done } : task
      )
    );
  };

  const deleteTask = (index: number) => {
    setTasks((prev) => prev.filter((task, i) => i !== index));
  };

  let completed = tasks.filter((task) => task.done).length;
  let notCompleted = tasks.length - completed;
  let totalTasks=completed + notCompleted
  return (
    <div className="flex flex-col min-h-screen justify-center items-center bg-gradient-to-tr from-indigo-100 to-indigo-950">
      <div className="flex gap-4 font-semibold text-amber-100 text-lg mb-10">
        <h2>completed: {completed}</h2>
        <h2>Not Completed: {notCompleted}</h2>
        <h2>total tasks: {totalTasks}</h2>
      </div>
      <div className="bg-white shadow-xl rounded-2xl p-10 w-[500px]">
        <h1 className="text-2xl font-bold text-center text-indigo-800 mb-6">
          My To-Do Lists &#128221;
        </h1>

        <form className="flex gap-2" onSubmit={addTask}>
          <input
            value={newTasks}
            onChange={(e) => setNewTasks(e.target.value)}
            type="text"
            placeholder="Add a new task..."
            className="flex-1 border-2 rounded-lg px-4 py-2 text-gray-700 focus:outline-none border-indigo-600"
          />
          <button
            type="submit"
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Add
          </button>
        </form>
        <h2 className="flex text-center items-center justify-center p-2 text-xl font-semibold text-indigo-800">
          my lists
        </h2>
        <ul className="mt-6 space-y-2">
          {tasks.map((task, index) => (
            <li
              key={index}
              className="flex items-center justify-between bg-indigo-50 p-3 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <input
                  type="checkbox"
                  className="accent-indigo-800 w-5 h-5 cursor-pointer"
                  checked={task.done}
                  onChange={() => toggleDone(index)}
                />
                <span
                  className={`${
                    task.done ? "line-through text-gray-400" : "text-gray-800"
                  }`}
                >
                  {task.text}
                </span>
              </div>
              <button
                onClick={() => deleteTask(index)}
                className="text-red-500 hover:text-red-700 cursor-pointer"
              >
                ✕
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
