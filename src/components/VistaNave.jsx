import { useContext } from "react";
import { NaveContext } from "../context/NaveContext.jsx";

function VistaNave() {
    const { nave } = useContext(NaveContext);

    return (
        <div className="vista-nave">
            <h3>Tu nave</h3>
            <ul className="lista-slots">
                {Object.entries(nave).map(([slot, pieza]) => (
                    <li key={slot} className={pieza ? "slot-lleno" : "slot-hueco"}>
                        <span className="slot-nombre">{slot}</span>
                        <span className="slot-pieza">{pieza ? pieza.nombre : "Vacío"}</span>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default VistaNave;
