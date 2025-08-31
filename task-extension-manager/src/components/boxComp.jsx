import { useContext } from "react"
import ThemeContext from "../contexts/ThemeProvider"

const BoxComp =({title,icon,description,onclick,slidebtn})=>{

    const {theme} = useContext(ThemeContext)

    return(
        <div className={`flex flex-col border-2 p-2 rounded-xl min-w-xs ${theme=>theme==="light"?"bg-black":"bg-white"}`}>
            <div className="flex">
                <div>
                    {icon}
                </div>
                <div>
                    <h1>{title}</h1>
                    <article>
                        {description}
                    </article>
                </div>
            </div>
            <div className="flex justify-between">
                <button className="bg-blue-400 p-1 px-2 rounded-xl">
                    remove
                </button>
                <button type="reset"> reset </button>
            </div>

        </div>
    )
}
export default BoxComp