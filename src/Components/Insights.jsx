import React, { useEffect, useState } from 'react'
import axios from 'axios';
import { useNotes } from '../Contexts/NotesContext'
import { useTask } from '../Contexts/TaskContext';
import { useTrash } from '../Contexts/TrashContext';
import { useTheme } from '../Contexts/ThemeContext';

function Insights() {

    const { notes, folders } = useNotes();
    const { tasks } = useTask();
    const { trash } = useTrash();
    const { theme } = useTheme();

    const [quote, setQuote] = useState(null);
    const [loading, setLoading] = useState(false);

    // ✅ Real Quote API (No fallback)
    const fetchQuote = async () => {
        try {
            setLoading(true);
            setQuote(null);

            const res = await axios.get(
              "https://dummyjson.com/quotes/random"
            );

            setQuote({
                q: res.data.quote,
                a: res.data.author
            });

        } catch (err) {
            console.error(err);
            setQuote("error");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { fetchQuote(); }, []);

    // stats
    const totalNotes = notes.length;
    const totalFolders = folders.length;
    const totalTasks = tasks.length;
    const deletedItems = trash.length;

    const recentNote =
        notes.length
        ? [...notes].sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt))[0]
        : null;

    const recentTask =
        tasks.length
        ? [...tasks].sort((a,b)=> new Date(b.createdAt)-new Date(a.createdAt))[0]
        : null;

    const pendingTasks = tasks.filter(t=>!t.completed).length;

    const hour = new Date().getHours();
    const greeting =
    hour < 12 ? "Good Morning ☀" :
    hour < 18 ? "Good Afternoon 🌤" :
    "Good Evening 🌙";

    const today = new Date().toLocaleDateString();

    return (
    <div className="min-h-screen p-10">

      {/* Header */}
      <h1 className='text-4xl font-extrabold text-center mb-2'>
        📊 Insights Dashboard
      </h1>

      <p className='text-center mb-12 opacity-70 text-lg'>
        {greeting} — {today}
      </p>

      {/* Stats */}
      <div className="grid md:grid-cols-4 gap-7 mb-14">
        <Stat title="Notes" value={totalNotes} icon="📝"/>
        <Stat title="Folders" value={totalFolders} icon="📂"/>
        <Stat title="Tasks" value={totalTasks} icon="✅"/>
        <Stat title="Trash" value={deletedItems} icon="🗑"/>
      </div>

      {/* Cards */}
      <div className="grid md:grid-cols-3 gap-7 mb-16">

        <Card title="Recent Note" icon="📝">
          {recentNote ? recentNote.title : "No Notes Yet"}
        </Card>

        <Card title="Recent Task" icon="📌">
          {recentTask ? recentTask.text : "No Tasks Yet"}
        </Card>

        <Card title="Pending Tasks" icon="⏳">
          {pendingTasks}
        </Card>

      </div>

      {/* Quote Section */}
      <div className='mx-auto max-w-2xl'>
        <div className={`p-10 rounded-3xl shadow-xl border transition
          ${theme==="light"
            ? "bg-white border-slate-200"
            : "bg-slate-800 border-slate-700"
          }`}>

            <h2 className='text-2xl font-semibold mb-6 text-center'>
              💡 Daily Motivation
            </h2>

            <div className="text-center">
              <button
                onClick={fetchQuote}
                className='mb-8 px-8 py-3 rounded-full font-semibold bg-indigo-600 hover:bg-indigo-700 active:scale-95 transition text-white shadow-lg'
              >
                Generate Quote
              </button>
            </div>

            {loading && (
              <p className='text-center animate-pulse'>
                Loading quote...
              </p>
            )}

            {quote === "error" && (
              <p className="text-center text-red-500">
                Failed to fetch quote. Try again.
              </p>
            )}

            {quote && quote !== "error" && !loading && (
              <div className="text-center space-y-3">
                <p className="italic text-xl leading-relaxed">
                  "{quote.q}"
                </p>
                <p className="opacity-70 text-sm">
                  — {quote.a}
                </p>
              </div>
            )}
        </div>
      </div>

    </div>
    )
}

export default Insights;



// ⭐ Stat Component
const Stat = ({ title, value, icon }) => {
  const { theme } = useTheme();

  return (
    <div
      className={`p-7 rounded-3xl shadow-lg text-center transition transform hover:-translate-y-1
      ${theme === "light"
        ? "bg-white border border-slate-200"
        : "bg-slate-800 border border-slate-700"
      }`}
    >
      <div className="text-3xl mb-2">{icon}</div>
      <p className="text-sm opacity-70">{title}</p>
      <h2 className="text-3xl font-bold mt-1">{value}</h2>
    </div>
  );
};


// ⭐ Card Component
const Card = ({ title, children, icon }) => {
  const { theme } = useTheme();

  return (
    <div
      className={`p-7 rounded-3xl shadow-lg transition hover:scale-[1.02]
      ${theme === "light"
        ? "bg-white border border-slate-200"
        : "bg-slate-800 border border-slate-700"
      }`}
    >
      <div className="flex items-center gap-2 mb-3 font-semibold text-lg">
        <span>{icon}</span>
        {title}
      </div>

      <p className="text-lg opacity-90">{children}</p>
    </div>
  );
};
