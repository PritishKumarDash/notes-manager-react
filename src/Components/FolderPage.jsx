import React, { useState } from "react";
import { useNotes } from "../Contexts/NotesContext";
import { useTheme } from "../Contexts/ThemeContext";

const FolderPage = () => {
  const [newFolder, setNewFolder] = useState("");
  const { folders, addFolder, deleteFolder, notes } = useNotes();
  const { theme } = useTheme();

  const handleAdd = () => {
    if (!newFolder.trim()) return;
    addFolder(newFolder.trim());
    setNewFolder("");
  };

  return (
    <div
      className={`py-12 px-4 transition-all duration-300
      ${theme === "light"
          ? "bg-slate-100 text-black"
          : "bg-slate-900 text-white"
      }`}
    >
      <div className="max-w-2xl mx-auto">

       
        <h1 className="text-3xl md:text-4xl font-bold mb-10 text-center">
          Manage Folders
        </h1>

    
        <div
          className={`p-6 rounded-2xl shadow-md mb-8 flex gap-3 transition
          ${theme === "light"
              ? "bg-white border border-slate-200"
              : "bg-slate-800 border border-slate-700"
          }`}
        >
          <input
            value={newFolder}
            onChange={(e) => setNewFolder(e.target.value)}
            placeholder="Enter folder name..."
            className={`flex-1 p-3 rounded-lg border outline-none transition
            ${theme === "light"
                ? "bg-white border-slate-300 focus:ring-2 focus:ring-emerald-400"
                : "bg-slate-700 border-slate-600 text-white focus:ring-2 focus:ring-emerald-500"
            }`}
          />

          <button
            onClick={handleAdd}
            className="bg-emerald-600 hover:bg-emerald-700 text-white px-5 py-3 rounded-lg transition font-medium"
          >
            Add
          </button>
        </div>

        <div className="space-y-4">
          {folders.map((folder) => {
            const count = notes.filter(
              (n) => n.folder === folder
            ).length;

            return (
              <div
                key={folder}
                className={`p-5 rounded-2xl shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex justify-between items-center
                ${theme === "light"
                    ? "bg-white border border-slate-200"
                    : "bg-slate-800 border border-slate-700"
                }`}
              >
                <div>
                  <h3 className="text-lg font-semibold">
                    {folder}
                  </h3>
                  <p className="text-sm opacity-70">
                    {count} notes
                  </p>
                </div>

                <button
                  onClick={() => deleteFolder(folder)}
                  className="text-red-500 hover:text-red-600 text-sm font-medium transition"
                >
                  Delete
                </button>
              </div>
            );
          })}
        </div>

        {folders.length === 0 && (
          <p className="text-center opacity-60 mt-6">
            No folders created yet.
          </p>
        )}
      </div>
    </div>
  );
};

export default FolderPage;
