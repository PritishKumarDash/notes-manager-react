import { createContext, useContext, useEffect, useState } from "react";
import { useTrash } from "./TrashContext";


const NotesContext = createContext();

export const useNotes = () => useContext(NotesContext);

export const NotesProvider = ({ children }) => {
    const [notes, setNotes] = useState(()=>{
        const storedNotes = localStorage.getItem("notes");
        return storedNotes?JSON.parse(storedNotes) : [];
    });
    const [folders, setFolders] = useState(()=>{
        const storedFolders = localStorage.getItem("folders")
        return storedFolders ? JSON.parse(storedFolders) : ["React", "DSA", "Personal"]
    });

    const [selectedFolder, setSelectedFolder] = useState("All Notes");
    const { addTrash } = useTrash(); 

    useEffect(()=>{
        localStorage.setItem("notes", JSON.stringify(notes))
    }, [notes])

    useEffect(() => {
        localStorage.setItem("folders", JSON.stringify(folders))
    }, [folders])

    const addNote = (note) =>{
        setNotes((prev) => [...prev, note]);
    }

    const deleteNote = (id) => {
         const note = notes.find(n => n.id === id);
        if(!note) return;
        addTrash(note, "note")

        setNotes((prev) => prev.filter((n) => n.id !== id))
    }

    const addFolder = (name) => {
        setFolders((prev) => prev.includes(name) ? prev : [...prev, name]);
    }

    const deleteFolder = (name) => {
        setFolders((prev) => prev.filter((f) => f !== name));
        setNotes((prev) => prev.filter((n) => n.folder !== name))
        setSelectedFolder("All Notes")
    }


    return(
        <NotesContext.Provider value={{ notes, folders, addNote, addFolder,deleteFolder, deleteNote, selectedFolder, setSelectedFolder }}>
            { children }
        </NotesContext.Provider>
    )
};