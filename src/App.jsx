import About from "./comp/About"
import Home from "./comp/Home"

import { lazy } from "react"

const Home = lazy(() => import("./comp/Home"))
const About = lazy(() => import("./comp/About"))

function App() {
  

  return (
    <>
      
      <h1>Vite + React</h1>
      <Home></Home>
      <About></About>
    </>
  )
}

export default App
