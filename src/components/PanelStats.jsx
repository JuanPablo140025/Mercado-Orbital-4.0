import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";

function PanelStats() {
    const { nave, reiniciarNave } = useContext(NaveContext);

    const elegidas = Object.values(nave).filter(Boolean);

    const sumar = (campo) => elegidas.reduce((suma, pieza) => suma + (pieza[campo] ?? 0), 0);

    const totales = {
        ataque: sumar("ataque"),
        velocidad: sumar("velocidad"),
        blindaje: sumar("blindaje"),
        costo: sumar("costo"),
    };

    const clasePura =
        elegidas.length === 5 && elegidas.every((pieza) => pieza.clase === elegidas[0].clase)
            ? elegidas[0].clase
            : null;

    return (
        <div className="panel-stats">
            <h3>Stats de la nave</h3>
            <p className="stats-piezas">Piezas: {elegidas.length} de 5</p>
            {clasePura && <p className="stats-clase">Nave de {clasePura}</p>}
            <ul>
                <li>Ataque <b>{totales.ataque}</b></li>
                <li>Velocidad <b>{totales.velocidad}</b></li>
                <li>Blindaje <b>{totales.blindaje}</b></li>
                <li>Costo <b>{totales.costo} cr</b></li>
            </ul>
            <button type="button" className="boton-agregar" onClick={reiniciarNave}>
                Reiniciar nave
            </button>
        </div>
    );
}

export default PanelStats;

