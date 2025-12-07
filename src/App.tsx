
import "./styles/Globals.css"

import {Navigate, Route, Routes} from "react-router-dom";
import TopBar from "./components/TopBar.tsx";
import Palette from "./pages/Palette.tsx";
import Home from "./pages/Home.tsx";
import CreateColor from "./pages/CreateColor.tsx";
import Settings from "./pages/Settings.tsx";
import {useColors} from "./context/ColorContext.tsx";

function App() {

    const { state } = useColors();
    const { theme, font } = state;

    const activeColor = state.colors.find(c=>c.id===state.activeColorId)?.hex;
    const fallbackColor = theme === "dark" ? "#ffffff" : "#000000";


  return (
    <div className={`app-root ${theme} font-${font}`}>
        <TopBar />
        <main className="app-main">
            <Routes>
                <Route path="/" element={<Home/>}/>
                <Route path="/palette" element={<Palette/>}/>
                <Route path="/create" element={<CreateColor/>}/>
                <Route path="/settings" element={<Settings/>}/>
                <Route path="*" element={<Navigate to="/" replace />}/>
            </Routes>
        </main>


        <div
            className="color-footer"
        style={{backgroundColor:activeColor||fallbackColor}}>

        </div>
    </div>
  )
}

export default App
