import { useContext } from "react";
import { TemaContext } from "../context/TemaContext.jsx";

const TEMAS = ["cian", "ambar", "violeta", "verde"];

function SelectorTema() {
    const { tema, cambiarTema } = useContext(TemaContext);

    return (
        <div className="selector-tema" role="group" aria-label="Selector de tema">
            {TEMAS.map((nombreTema) => (
                <button
                    key={nombreTema}
                    type="button"
                    className={`boton-tema${tema === nombreTema ? " activo" : ""}`}
                    onClick={() => cambiarTema(nombreTema)}
                >
                    {nombreTema}
                </button>
            ))}
        </div>
    );
}

export default SelectorTema;
