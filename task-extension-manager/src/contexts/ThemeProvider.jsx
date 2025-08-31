import React from "react";
import { useState } from "react";


const ThemeContext = React.createContext()

export const ThemeProvider = ({children}) =>{

    const [theme,setTheme] = useState("Light")

    const toggletheme = () =>{
        setTheme(
            theme=>theme==="light"?"dark":"light"
        )
    }

    return(

        <ThemeContext.Provider value={{theme,toggletheme}}>
            {children}
        </ThemeContext.Provider>
    )
}


export default ThemeContext