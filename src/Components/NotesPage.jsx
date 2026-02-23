import React, { useMemo, useState } from "react";
import { useNotes } from "../Contexts/NotesContext";
import { useTheme } from "../Contexts/ThemeContext";

const NotesPage = () => {
    const { theme } = useTheme();
    const { notes, addNote, deleteNote, folders, selectedFolder, setSelectedFolder } = useNotes();

    const [title, setTitle] = useState("");
    const [content, setContent] = useState("");
    const [folder, setFolder] = useState(folders[0] || "");
    const [search, setSearch] = useState("")
    const [sort, setSort] = useState("new")

    const handleSave = () => {
        if (!title || !content) return;

        addNote({
            id: Date.now(),
            title,
            content,
            folder,
            createdAt: new Date().toISOString(),
        });

        setTitle("");
        setContent("");
    };

      const folderCounts = useMemo(() => {
        const counts = {};
        folders.forEach(f => {
        counts[f] = notes.filter(n => n.folder === f).length;
        });
        return counts;
        }, [notes, folders]);

    const filteredNotes = useMemo(() => {
        let result = notes;

        if(selectedFolder !== "All Notes"){
            result = result.filter(n => n.folder === selectedFolder)
        }

        if(search.trim() !== ""){
            result = result.filter(n => 
                n.title.toLowerCase().includes(search.toLowerCase()) ||
                n.content.toLowerCase().includes(search.toLowerCase())
            );
        }

        if(sort === "new"){
            result = [...result].sort(
                (a,b) => new Date(b.createdAt) - new Date(a.createdAt));
        }

        if(sort === "az"){
            result = [...result].sort(
                (a,b) => a.title.localeCompare(b.title)
            )
        };
        
        return result;
    }, [notes, selectedFolder, search, sort]);

    return (
        <div
            className={`mt-5 max-w-5xl mx-auto p-4 transition-all duration-300
            ${theme === "light" ? "bg-slate-100 text-black" : "bg-slate-900 text-white"}`}
        >
            <div className="flex gap-2 flex-wrap mb-4">
                <button onClick={() => setSelectedFolder("All Notes")}
                    className={`px-3 py-1 rounded border text-sm 
                    ${selectedFolder === "All Notes" ? "bg-emerald-600 text-white" : "bg-transparent"}`}>
                        All Notes
                        <span className="text-xs opacity-70">
                    ({notes.length})
                </span>
                </button>
                {folders.map(f => (
                    <button key={f}
                    onClick={() => setSelectedFolder(f)}
                    className = {`px-3 py-1 rounded border text-sm
                        ${selectedFolder === f ? "bg-emerald-600 text-white" : "bg-transparent"}`}
                    >{f}
                    <span className="text-xs opacity-70">({folderCounts[f]})</span>
                    </button>
                ))}
            </div>

            <h2 className="text-lg font-semibold mb-3">{selectedFolder}</h2>

            <div className="flex gap-3 mb-4">
                <input placeholder="Search..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="border p-2 flex-1 rounded" />

                <select value={sort}
                onChange={(e) => setSort(e.target.value)}
                className={`border p-2 rounded ${theme === "light" ? "bg-slate-100 text-black" : "bg-slate-900 text-white"}`}>
                    <option value="new">Newest</option>
                    <option value="az">A-Z</option>
                </select>
            </div>

            <div
                className={`p-4 mb-4 rounded border transition-all duration-300
                ${theme === "light" ? "bg-white" : "bg-slate-800 border-slate-700"}`}
            >
                <input
                    type="text"
                    value={title}
                    placeholder="Title"
                    onChange={(e) => setTitle(e.target.value)}
                    className={`w-full border mb-2 p-2 rounded
                    ${theme === "light"
                            ? "bg-white text-black border-slate-300"
                            : "bg-slate-700 text-white border-slate-600"
                        }`}
                />

                <textarea
                    value={content}
                    placeholder="Content"
                    onChange={(e) => setContent(e.target.value)}
                    className={`w-full border mb-2 p-2 rounded
                    ${theme === "light"
                            ? "bg-white text-black border-slate-300"
                            : "bg-slate-700 text-white border-slate-600"
                        }`}
                />

                <select
                    value={folder}
                    onChange={(e) => setFolder(e.target.value)}
                    className={`border mb-2 p-2 mr-3 rounded
                    ${theme === "light"
                            ? "bg-white text-black border-slate-300"
                            : "bg-slate-700 text-white border-slate-600"
                        }`}
                >
                    {folders.map((f) => (
                        <option key={f} value={f}>
                            {f}
                        </option>
                    ))}
                </select>

                <button
                    onClick={handleSave}
                    className="text-white bg-emerald-600 px-4 py-2 rounded hover:bg-emerald-700 transition"
                >
                    Save Note
                </button>
            </div>

            {filteredNotes.length === 0 && (
                <p className="text-center opacity-60">No notes found</p>
            )}

           {filteredNotes.map((n) => (
            <div
            key={n.id}
            className={`p-4 mb-4 rounded-2xl shadow-md transition-all duration-300 hover:shadow-xl hover:-translate-y-1
            ${theme === "light"
            ? "bg-white border border-slate-200"
            : "bg-slate-800 border border-slate-700"
            }`}
            >

            <div className="flex justify-between items-start mb-2">
            <h3 className="text-lg font-semibold tracking-wide">
            {n.title}
            </h3>

            <span
            className={`text-xs px-3 py-1 rounded-full font-medium
            ${theme === "light"
            ? "bg-slate-200 text-slate-700"
            : "bg-slate-700 text-slate-200"
          }`}
            >
            {n.folder}
            </span>
    </div>


    <p className="text-sm opacity-80 leading-relaxed mb-3">
      {n.content}
    </p>

   
    <div className="flex justify-between items-center text-xs opacity-70">
      <span>
        {new Date(n.createdAt).toLocaleDateString()}
      </span>

      <button
        onClick={() => deleteNote(n.id)}
        className="text-red-500 hover:text-red-600 font-medium transition"
      >
        Delete
      </button>
    </div>
  </div>
))}

        </div>
    );
};
export default NotesPage;
