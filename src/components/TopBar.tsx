import { GiPaintBrush } from "react-icons/gi";
import { Link } from "react-router-dom";

export default function TopBar() {
    return (
        <header className="topbar">
            <div className="brand">
                <GiPaintBrush size={22} />
                <span className="brand-text">Atelier - Colori</span>
            </div>
            <nav className="nav">
                {/* Rimuovere style inline */}
                <Link to="/">Home</Link>
                <Link to="/create">Crea colore</Link>
                <Link to="/palette">Palette</Link>
                <Link to="/settings">Impostazioni</Link>
            </nav>
        </header>
    );
}
