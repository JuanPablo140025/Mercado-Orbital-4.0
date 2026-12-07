import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";

function ResumenNave() {
    const { nave } = useContext(NaveContext);
    const piezasElegidas = Object.values(nave).filter(Boolean);
    const totalCosto = piezasElegidas.reduce((suma, pieza) => suma + (pieza.costo ?? 0), 0);

    return (
        <p className="resumen-nave">
            Tu nave: {piezasElegidas.length} piezas · {totalCosto} cr
        </p>
    );
}

export default ResumenNave;
