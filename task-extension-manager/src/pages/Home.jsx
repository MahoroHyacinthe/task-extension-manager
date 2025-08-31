import BoxComp from "../components/boxComp"
import { useContext } from "react"
import ThemeContext from "../contexts/ThemeProvider"
import { ThemeProvider } from "../contexts/ThemeProvider"
const Home = ()=>{


    const {theme} = useContext(ThemeContext)
    const {toggletheme} =useContext(ThemeContext)
    

    return (
        <div className={` h-screen flex flex-col gap-3 p-2 ${theme==="light"?"bg-gray-700":"bg-white"}`}>
            <div className={`${theme==="light"?"bg-gray-600 text-gray-200":"bg-gray-200 text-black"} flex justify-between p-4 px-5 rounded-2xl `}>
                <div>
                    <span>
                     <img src="task-extension-manager/public/logo.svg" alt="" />
                    </span>
                    <span>
                        <img src="logo.svg" alt="" />
                    </span>
                </div>
                <div onClick={toggletheme}>
                    <img src="icon-sun.svg" alt="" />
                </div>
              
            </div>
            <div>
                <h1 className="font-bold text-2xl px-5">extension List</h1>
            </div>
            <div className="p-3 grid gap-2 min-sm:flex min-sm:flex-wrap md:flex flex-wrap   ">
                <BoxComp
                 title="lask"
                 description="sdsdsfsdfsadfd"
                />
                <BoxComp
                 title="lask"
                 description="sdsdsfsdfsadfd"
                />
                <BoxComp
                 title="lask"
                 description="sdsdsfsdfsadfd"
                />
                <BoxComp
                 title="lask"
                 description="sdsdsfsdfsadfd"
                />
                <BoxComp
                 title="lask"
                 description="sdsdsfsdfsadfd"
                />
            </div>
        </div>
    )
}

export default Home