import { Link, useParams } from "react-router";
import { PLANETAS } from "../data/planetas.js";

function PaginaDetallePlaneta() {
    const { id } = useParams();
    const planeta = PLANETAS.find((item) => item.id === Number(id));

    if (!planeta) {
        return (
            <section className="pagina-estado">
                <h2>Planeta no encontrado</h2>
                <p>No existe ningún planeta con el id {id}.</p>
                <Link to="/planetas" className="boton-constructor">
                    Volver a planetas
                </Link>
            </section>
        );
    }

    return (
        <section className="detalle-planeta">
            <h2 className="titulo-pagina">{planeta.nombre}</h2>
            {planeta.imagen && (
                <img
                    src={planeta.imagen}
                    alt={`Vista de ${planeta.nombre}`}
                    className="imagen-planeta-detalle"
                />
            )}
            <p><strong>ID:</strong> {planeta.id}</p>
            <p><strong>Clima:</strong> {planeta.clima}</p>
            <p><strong>Distancia:</strong> {planeta.distancia}</p>
            <p>{planeta.descripcion}</p>
            <Link to="/planetas" className="boton-constructor">
                Volver a planetas
            </Link>
        </section>
    );
}

export default PaginaDetallePlaneta;

