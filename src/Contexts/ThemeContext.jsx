import { useContext, createContext, useState } from "react";

export const ThemeContext = createContext({
    theme: "light",
    toggleTheme: () => {},
})

export const useTheme = () => useContext(ThemeContext)

export const ThemeProvider = ({ children }) => {
    const [theme, setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme((prev) => ((prev === "light" ? "dark" : "light")))
    }

    return(
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <div className={`min-h-screen flex flex-col transition duration-500 
                ${theme === "light" ? "bg-slate-100 text-slate-900" : "bg-slate-900 text-slate-100"}`}>{children}</div>
        </ThemeContext.Provider>
    )
}