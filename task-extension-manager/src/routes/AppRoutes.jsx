import Home from "../pages/Home";
import { Routes } from "react-router-dom";
import { Route } from "react-router-dom";
const AppRoutes =()=>{
    
    return (
        <Routes>
            <Route path="/" element={<Home/>}/>
        </Routes>
    )
}

export default AppRoutes