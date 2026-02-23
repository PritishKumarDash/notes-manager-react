import { useTrash } from "../Contexts/TrashContext";
import { useNotes } from "../Contexts/NotesContext";
import { useTask } from "../Contexts/TaskContext";
import { useTheme } from "../Contexts/ThemeContext";

function TrashPage() {

  const { trash, deleteForever, setTrash } = useTrash();
  const { addNote } = useNotes();
  const { addTask } = useTask();
  const { theme } = useTheme();

  const restore = (item) => {

    if(item.type === "note")
      addNote(item.data);

    if(item.type === "task")
     addTask({ ...item.data, id: Date.now() });


    setTrash(prev => prev.filter(t => t.id !== item.id));
  };

  return (
    <div
      className={`min-h-screen p-10 transition-all duration-500
      ${
        theme === "light"
          ? "bg-gradient-to-br from-indigo-100 via-white to-purple-100 text-black"
          : "bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white"
      }`}
    >

      {/* HEADER */}
      <h1 className="text-4xl font-extrabold mb-10 text-center">
        🗑 Trash Manager
      </h1>


      {/* EMPTY STATE */}
      {trash.length === 0 && (
        <div className="text-center mt-20 opacity-70">
          <p className="text-6xl mb-4">🗑</p>
          <p className="text-xl font-medium">Trash is Empty</p>
          <p className="text-sm opacity-60">Deleted notes & tasks will appear here</p>
        </div>
      )}


      {/* TRASH ITEMS */}
      <div className="max-w-4xl mx-auto space-y-6">

        {trash.map(item => (
          <div
            key={item.id}
            className={`p-6 rounded-2xl shadow-xl backdrop-blur-lg border transition-all duration-300 hover:scale-[1.02]
            ${
              theme === "light"
                ? "bg-white/70 border-gray-200"
                : "bg-white/5 border-white/10"
            }`}
          >

            {/* TYPE BADGE */}
            <div className="flex justify-between items-start mb-3">

              <span
                className={`px-3 py-1 text-xs rounded-full font-semibold
                ${
                  item.type === "note"
                    ? "bg-indigo-500 text-white"
                    : "bg-emerald-500 text-white"
                }`}
              >
                {item.type.toUpperCase()}
              </span>

            </div>

            {/* TITLE */}
            <h2 className="text-lg font-semibold mb-1">
              {item.data.title || item.data.text}
            </h2>

            {/* CONTENT PREVIEW */}
            {item.data.content && (
              <p className="text-sm opacity-70 mb-4 line-clamp-2">
                {item.data.content}
              </p>
            )}

            {/* ACTION BUTTONS */}
            <div className="flex justify-between">

              <button
                onClick={() => restore(item)}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-emerald-500 text-white hover:bg-emerald-600 transition shadow-md"
              >
                ♻ Restore
              </button>

              <button
                onClick={() => deleteForever(item.id)}
                className="flex items-center gap-2 px-5 py-2 rounded-xl bg-red-500 text-white hover:bg-red-600 transition shadow-md"
              >
                ❌ Delete Forever
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}

export default TrashPage;
