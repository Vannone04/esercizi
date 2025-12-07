import {useColors} from "../context/ColorContext.tsx";
import {useState} from "react";
import {Link} from "react-router-dom";


export default function CreateColor() {
    const { addColor } = useColors()

    const [name, setName] = useState("")
    const [hex, setHex] = useState("#000000");
    const [error, setError] = useState("")

    function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault()

        if(!name.trim()) {
            setError("il nome non può essere vuoto")
            return;
        }
        if (!/^#([0-9A-F]{3}){1,2}$/i.test(hex)) {
            setError("Colore HEX non valido");
            return;
        }

        addColor(name, hex)
        setError("")
        setName("")
    }

    return(
        <div style={ {padding:"20px"} }>
            <h1>Crea un nuovo colore 🎨</h1>

            <form onSubmit={handleSubmit}
                style={{
                    display:"flex",
                    flexDirection:"column",
                    gap: "12px",
                    maxWidth: "300px"
            }}>
                <label>
                    Nome colore:
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="es.: giallo"/>

                </label>

                <label>
                    Valore Hex:
                    <input
                        type="color"
                        value={hex}
                        onChange={(e) => setHex(e.target.value)}/>
                </label>

                <button type="submit">
                    Aggiungi colore
                </button>

                {error && (
                    <p style={{ color: "red", fontWeight: "bold" }}>{error}</p>
                )}

            </form>

            <div style={{marginTop:"20px"}}>
                <Link to="/palette">Vai alla palette</Link>
            </div>

        </div>
    )
}


