import AppRoutes from "./routes/AppRoutes"
import { BrowserRouter, Route } from "react-router-dom"
import { ThemeProvider } from "./contexts/ThemeProvider"

function App() {

  return (
    <BrowserRouter>
     <ThemeProvider>
      <AppRoutes/>
     </ThemeProvider>
    </BrowserRouter>
  )

}

export default App
