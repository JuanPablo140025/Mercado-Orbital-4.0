import { useContext } from "react";
import { URL_API } from "../config.js";
import { NaveContext } from "../context/NaveContext.jsx";
import { iniciarArrastre, terminarArrastre } from "../kit/arrastre.js";

const CATEGORIAS = ["chasis", "casco", "motor", "alas", "arma"];

function SelectorPiezas({ piezas }) {
    const { elegirPieza } = useContext(NaveContext);

    return (
        <div className="selector-piezas">
            {CATEGORIAS.map((categoria) => (
                <div key={categoria} className="grupo-piezas">
                    <h3>{categoria}</h3>
                    <div className="lista-piezas">
                        {piezas
                            .filter((pieza) => pieza.categoria === categoria)
                            .map((pieza) => (
                                <button
                                    key={pieza.id}
                                    className="boton-pieza"
                                    draggable
                                    onDragStart={(e) => iniciarArrastre(e, pieza)}
                                    onDragEnd={terminarArrastre}
                                    onClick={() => elegirPieza(pieza)}
                                >
                                    <img src={`${URL_API}/${pieza.imagen}`} alt="" width="56" height="56" />
                                    <span className="pieza-nombre">{pieza.nombre}</span>
                                    <span className={`pieza-clase clase-${pieza.clase}`}>{pieza.clase}</span>
                                </button>
                            ))}
                    </div>
                </div>
            ))}
        </div>
    );
}

export default SelectorPiezas;
