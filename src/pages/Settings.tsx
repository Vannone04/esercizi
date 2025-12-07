import {useColors} from "../context/ColorContext.tsx";


export default function Settings() {
    const {state, dispatch} = useColors()
    const {theme, font} = state;


    return(
        <div className="page">
            <h1>⚙️ Impostazioni</h1>

            <section style={{
                marginTop:"20px"
            }}>
                <h2>Tema</h2>
                <div style={{
                    display:"flex",
                    gap:"12px",
                    marginTop:"10px"
                }}>
                    <button onClick={
                        ()=>dispatch({type:"SET_THEME", payload:"dark"})}
                            style={{
                                padding:"8px 12px",
                                background: theme==="dark"?"#ff7a59" : "#222",
                                color:"white",
                                borderRadius:"8px",
                                border:"none"
                            }}>
                        Scuro
                    </button>

                    <button
                        onClick={() => dispatch({ type: "SET_THEME", payload: "light" })}
                        style={{
                            padding: "8px 12px",
                            background: theme === "light" ? "#ff7a59" : "#ddd",
                            color: theme === "light" ? "white" : "#222",
                            borderRadius: "8px",
                            border: "none",
                        }}
                    >
                        Chiaro
                    </button>

                </div>
            </section>


            <section style={{
                marginTop:"30px"
            }}>
                <h2>Font</h2>
                <div style={{
                    display: "flex", gap: "12px", marginTop: "10px"
                }}>

                    <button
                        onClick={() => dispatch({ type: "SET_FONT", payload: "inter" })}
                        style={{
                            padding: "8px 12px",
                            background: font === "inter" ? "#ff7a59" : "#222",
                            color: "white",
                            borderRadius: "8px",
                            border: "none",
                        }}
                    >
                        Inter
                    </button>



                    <button
                        onClick={() => dispatch({ type: "SET_FONT", payload: "serif" })}
                        style={{
                            padding: "8px 12px",
                            background: font === "serif" ? "#ff7a59" : "#ddd",
                            color: font === "serif" ? "white" : "#222",
                            borderRadius: "8px",
                            border: "none",
                        }}
                    >
                        Serif
                    </button>


                </div>
            </section>




        </div>
    )
}
