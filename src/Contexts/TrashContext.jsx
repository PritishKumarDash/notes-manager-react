import { useContext, createContext, useEffect, useState } from "react";

const TrashContext = createContext();

export const useTrash = () => useContext(TrashContext);

export const TrashProvider = ({ children }) => {
        const [trash, setTrash] = useState(() => {
            const stored = localStorage.getItem("trash");
            return stored ? JSON.parse(stored) : [];
        })

        useEffect(() =>{
            localStorage.setItem("trash", JSON.stringify(trash))
        }, [trash])

        const addTrash = (item, type) => {
            setTrash(prev => [...prev, {id: item.id, type, data: item}]);
        }

        const restoreTrash = (id) => {
            const item = trash.find(t => t.id === id);
            return item;
        }

        const deleteForever = (id) => {
            setTrash(prev => prev.filter(t => t.id !== id));
        }

        return(
            <TrashContext.Provider value={{ trash, setTrash, addTrash, restoreTrash, deleteForever }}>
                { children }
            </TrashContext.Provider>
        )
}