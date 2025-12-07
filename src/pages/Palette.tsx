import {useColors} from "../context/ColorContext.tsx";
import {Link} from "react-router-dom";


export default function Palette() {
    const { state, removeColor, setActive } = useColors()
    const {colors, activeColorId} = state;

    return(
        <div style={{padding:"20px"}}>
            <h1>🎨 La tua palette</h1>

            {colors.length===0 && (
                <p>
                    Nessun colore creato.
                    <Link to = "/create">Creane uno</Link>
                </p>
            )}


            <div
                style={{
                    marginTop: "20px",
                    display: "grid",
                    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
                    gap: "16px",
                }}>
                {colors.map((color)=>{
                    const isActive = activeColorId === color.id;

                    return(
                        <div
                            key={color.id}
                            style={{

                                border: isActive ? "3px solid #ff799c" : "2px solid #aaa",
                                borderRadius: "12px",
                                padding: "10px",
                                display: "flex",
                                flexDirection: "column",
                                alignItems: "center",
                                background: "#f3f3f3",
                                flexWrap: "wrap",
                                width: "1800px",
                            }}
                        >
                            <div
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    borderRadius: "8px",
                                    background: color.hex,
                                    marginBottom: "10px",
                                }}
                            ></div>

                            <strong style={{color:"black"}}>{color.name}</strong>
                            <span style={{ fontSize: "12px", opacity: 0.7 }}>{color.hex}</span>


                            <div style={{ marginTop: "10px", display: "flex", gap: "6px" }}>
                                <button onClick={()=>setActive(color.id)}>
                                    Attiva
                                </button>

                                <button onClick={()=>removeColor(color.id)}
                                style={{ background: "#ff5a5a", color: "white" }}>
                                    Elimina
                                </button>
                            </div>
                        </div>

                    );

                })}


            </div>


            <div style={{marginTop : "20px" }}>
                <Link to="/create">+ Aggiungi un nuovo colore</Link>
            </div>
        </div>
    )
}